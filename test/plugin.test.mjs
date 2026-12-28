import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import net from 'node:net'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../lib/index.js'
import { joinUpstreamPath } from '../lib/proxy.js'

function createHost() {
  const routes = new Map()
  const upgrades = new Map()
  const logs = []
  const disposers = []
  const webServer = {
    port: 0,
    protocol: 'http:',
    register(route) {
      const key = route.kind + ':' + route.path
      if (routes.has(key)) throw new Error('duplicate route ' + key)
      routes.set(key, route)
      return () => { routes.delete(key) }
    },
    registerUpgrade(route) {
      if (upgrades.has(route.path)) throw new Error('duplicate upgrade ' + route.path)
      upgrades.set(route.path, route)
      return () => { upgrades.delete(route.path) }
    },
  }
  const ctx = {
    webServer,
    logger: {
      info(message) { logs.push({ level: 'info', message: String(message) }) },
      warn(message) { logs.push({ level: 'warn', message: String(message) }) },
    },
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') disposers.push(dispose)
      return () => {}
    },
  }
  return {
    ctx,
    routes,
    upgrades,
    logs,
    dispose() {
      for (let i = disposers.length - 1; i >= 0; i--) disposers[i]()
    },
  }
}

const serverSockets = new WeakMap()

function track(server) {
  const sockets = new Set()
  server.on('connection', (socket) => {
    sockets.add(socket)
    socket.on('close', () => sockets.delete(socket))
  })
  serverSockets.set(server, sockets)
  return server
}

function dispatch(host, req, res) {
  const url = new URL(req.url || '/', 'http://localhost')
  let route = host.routes.get('exact:' + url.pathname)
  if (!route) {
    let best
    for (const candidate of host.routes.values()) {
      if (candidate.kind !== 'prefix') continue
      if (url.pathname !== candidate.path && !url.pathname.startsWith(candidate.path + '/')) continue
      if (!best || candidate.path.length > best.path.length) best = candidate
    }
    route = best
  }
  if (!route) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
    res.end('no route')
    return
  }
  Promise.resolve(route.handler(req, res, undefined)).catch((error) => {
    if (!res.headersSent) res.writeHead(500)
    res.end(String(error))
  })
}

function startHarness(host) {
  const server = track(http.createServer((req, res) => dispatch(host, req, res)))
  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url || '/', 'http://localhost')
    const route = host.upgrades.get(url.pathname)
    if (!route) {
      socket.destroy()
      return
    }
    Promise.resolve(route.handler(req, socket, head, undefined)).catch(() => socket.destroy())
  })
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => resolve(server))
  })
}

function listen(server) {
  track(server)
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => resolve(server))
  })
}

function close(server) {
  return new Promise((resolve) => {
    if (!server) { resolve(); return }
    const sockets = serverSockets.get(server)
    if (sockets) {
      for (const socket of sockets) {
        try { socket.destroy() } catch (error) { /* ignore */ }
      }
    }
    try { server.closeAllConnections?.() } catch (error) { /* ignore */ }
    server.close(() => resolve())
  })
}

function request(port, path, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      host: '127.0.0.1',
      port,
      path,
      method: options.method || 'GET',
      headers: options.headers || {},
    }, (res) => {
      const chunks = []
      res.on('data', (chunk) => chunks.push(chunk))
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks).toString('utf8'),
      }))
    })
    req.on('error', reject)
    if (options.body !== undefined) req.write(options.body)
    req.end()
  })
}

async function makeDist() {
  const root = await mkdtemp(join(tmpdir(), 'dsh-legacy-test-'))
  const dist = join(root, 'dist')
  await mkdir(join(dist, 'assets'), { recursive: true })
  await writeFile(join(dist, 'index.html'), '<!doctype html><script type="module" src="./assets/index-abc123.js"></script>')
  await writeFile(join(dist, 'assets', 'index-abc123.js'), 'export const legacy = true')
  await writeFile(join(dist, 'assets', 'style-abc123.css'), 'body{color:#000}')
  await writeFile(join(root, 'secret.txt'), 'do not serve me')
  return { root, dist }
}

test('missing dist/index.html logs a clear warning and registers no routes', async () => {
  const host = createHost()
  const dir = await mkdtemp(join(tmpdir(), 'dsh-legacy-missing-'))
  try {
    apply(host.ctx, { distDir: join(dir, 'does-not-exist'), legacyDir: join(dir, 'no-legacy') })
    assert.equal(host.routes.size, 0)
    assert.equal(host.upgrades.size, 0)
    const warning = host.logs.find((entry) =>
      entry.level === 'warn' && entry.message.includes('dist/index.html not found'))
    assert.ok(warning, 'expected a missing-dist warning')
    assert.match(warning.message, /not registered/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('missing dist directory without index.html also skips registration without throwing', async () => {
  const host = createHost()
  const dir = await mkdtemp(join(tmpdir(), 'dsh-legacy-empty-'))
  try {
    apply(host.ctx, { distDir: dir, legacyDir: join(dir, 'no-legacy') })
    assert.equal(host.routes.size, 0)
    assert.equal(host.upgrades.size, 0)
    assert.ok(host.logs.some((entry) => entry.message.includes('not found')))
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('serves /legacy/ with SPA fallback, immutable hashed assets, traversal protection and no root takeover', async () => {
  const { root, dist } = await makeDist()
  const host = createHost()
  let server
  try {
    apply(host.ctx, { distDir: dist, legacyDir: join(root, 'no-legacy') })
    assert.deepEqual([...host.routes.keys()].sort(), ['prefix:/legacy', 'prefix:/legacy-api'])
    assert.deepEqual([...host.upgrades.keys()], ['/legacy-api/remote.mux'])
    server = await startHarness(host)
    const port = server.address().port

    const redirect = await request(port, '/legacy')
    assert.equal(redirect.status, 302)
    assert.equal(redirect.headers.location, '/legacy/')

    const index = await request(port, '/legacy/')
    assert.equal(index.status, 200)
    assert.match(index.headers['content-type'], /text\/html/)
    assert.equal(index.headers['cache-control'], 'no-cache')
    assert.ok(index.body.includes('index-abc123.js'))

    const asset = await request(port, '/legacy/assets/index-abc123.js')
    assert.equal(asset.status, 200)
    assert.match(asset.headers['content-type'], /javascript/)
    assert.match(asset.headers['cache-control'], /immutable/)
    assert.ok(asset.body.includes('legacy = true'))

    const spa = await request(port, '/legacy/some/spa/route')
    assert.equal(spa.status, 200)
    assert.match(spa.headers['content-type'], /text\/html/)
    assert.ok(spa.body.includes('<div class="app">') || spa.body.includes('index-abc123.js'))

    const missingAsset = await request(port, '/legacy/assets/missing.js')
    assert.equal(missingAsset.status, 404)

    const traversal = await request(port, '/legacy/%2e%2e/secret.txt')
    assert.equal(traversal.status, 404)
    assert.ok(!traversal.body.includes('do not serve me'))

    const post = await request(port, '/legacy/', { method: 'POST', body: 'x' })
    assert.equal(post.status, 405)
    assert.equal(post.headers.allow, 'GET, HEAD')

    const rootRequest = await request(port, '/')
    assert.equal(rootRequest.status, 404)
    assert.equal(rootRequest.body, 'no route')

    const apiRoot = await request(port, '/api/session/list')
    assert.equal(apiRoot.status, 404)
    assert.equal(apiRoot.body, 'no route')

    host.dispose()
    assert.equal(host.routes.size, 0)
    assert.equal(host.upgrades.size, 0)
  } finally {
    await close(server)
    await rm(root, { recursive: true, force: true })
  }
})

test('proxy forwards RPC requests, headers and streaming SSE without buffering', async () => {
  const { root, dist } = await makeDist()
  const seen = []
  const upstream = http.createServer((req, res) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf8')
      seen.push({ url: req.url, method: req.method, headers: req.headers, body })
      if (req.url === '/api/session/list') {
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ echoed: JSON.parse(body) }))
      } else if (req.url === '/api/sse') {
        res.writeHead(200, { 'content-type': 'text/event-stream; charset=utf-8' })
        res.write('data: first\n\n')
        setTimeout(() => {
          res.write('data: second\n\n')
          res.end()
        }, 300)
      } else {
        res.writeHead(404)
        res.end('upstream nope')
      }
    })
  })
  await listen(upstream)
  const upstreamPort = upstream.address().port
  const host = createHost()
  let server
  try {
    apply(host.ctx, { distDir: dist, legacyDir: join(root, 'no-legacy'), apiBase: 'http://127.0.0.1:' + upstreamPort })
    server = await startHarness(host)
    const port = server.address().port

    const payload = JSON.stringify({ type: 'client-request', rpcId: 'r1', method: 'session/list', payload: { args: { _request: {} } } })
    const rpcResponse = await request(port, '/legacy-api/session/list', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        cookie: 'session=abc',
        authorization: 'Bearer token-1',
      },
      body: payload,
    })
    assert.equal(rpcResponse.status, 200)
    assert.equal(rpcResponse.headers['x-accel-buffering'], 'no')
    assert.ok(rpcResponse.body.includes('client-request'))
    const forwarded = seen.find((entry) => entry.url === '/api/session/list')
    assert.ok(forwarded, 'upstream receives /api/session/list')
    assert.equal(forwarded.method, 'POST')
    assert.equal(forwarded.headers.cookie, 'session=abc')
    assert.equal(forwarded.headers.authorization, 'Bearer token-1')
    assert.equal(forwarded.headers['accept-encoding'], 'identity')
    assert.equal(forwarded.body, payload)

    const sse = await new Promise((resolve, reject) => {
      const req = http.get({
        host: '127.0.0.1',
        port,
        path: '/legacy-api/sse',
        headers: { accept: 'text/event-stream' },
      }, (res) => {
        let buffer = ''
        let firstAt = null
        res.on('data', (chunk) => {
          buffer += chunk.toString('utf8')
          if (firstAt === null && buffer.includes('data: first')) firstAt = Date.now()
        })
        res.on('end', () => resolve({ headers: res.headers, buffer, firstAt, endAt: Date.now() }))
      })
      req.on('error', reject)
    })
    assert.equal(sse.headers['x-accel-buffering'], 'no')
    assert.match(sse.headers['cache-control'], /no-cache/)
    assert.match(sse.headers['content-type'], /text\/event-stream/)
    assert.ok(sse.buffer.includes('data: first'))
    assert.ok(sse.buffer.includes('data: second'))
    assert.ok(sse.firstAt !== null, 'first SSE event arrived')
    assert.ok(sse.endAt - sse.firstAt >= 180, 'first SSE event arrived before the delayed second event (was not buffered)')
    const sseSeen = seen.find((entry) => entry.url === '/api/sse')
    assert.equal(sseSeen.headers['accept-encoding'], 'identity')
  } finally {
    await close(server)
    await close(upstream)
    await rm(root, { recursive: true, force: true })
  }
})

test('upgrade proxy relays the WebSocket mux byte stream, cookies and path', async () => {
  const { root, dist } = await makeDist()
  let upstreamSeen = null
  const upstream = http.createServer((req, res) => {
    res.writeHead(404)
    res.end()
  })
  upstream.on('upgrade', (req, socket) => {
    upstreamSeen = { url: req.url, headers: req.headers }
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n\r\n')
    socket.on('data', (chunk) => socket.write(chunk))
    socket.on('error', () => {})
  })
  await listen(upstream)
  const upstreamPort = upstream.address().port
  const host = createHost()
  let server
  try {
    apply(host.ctx, { distDir: dist, legacyDir: join(root, 'no-legacy'), apiBase: 'http://127.0.0.1:' + upstreamPort })
    server = await startHarness(host)
    const port = server.address().port

    const result = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        socket.destroy()
        reject(new Error('upgrade proxy timed out'))
      }, 3000)
      const socket = net.connect(port, '127.0.0.1', () => {
        socket.write(
          'GET /legacy-api/remote.mux HTTP/1.1\r\n' +
          'Host: 127.0.0.1:' + port + '\r\n' +
          'Connection: Upgrade\r\n' +
          'Upgrade: websocket\r\n' +
          'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n' +
          'Sec-WebSocket-Version: 13\r\n' +
          'Origin: http://127.0.0.1:' + port + '\r\n' +
          'Cookie: session=abc\r\n\r\n'
        )
      })
      let buffer = Buffer.alloc(0)
      let upgraded = false
      let header = ''
      socket.on('data', (chunk) => {
        buffer = Buffer.concat([buffer, chunk])
        if (!upgraded) {
          const index = buffer.indexOf('\r\n\r\n')
          if (index === -1) return
          header = buffer.slice(0, index).toString('utf8')
          buffer = buffer.slice(index + 4)
          upgraded = true
          socket.write('echo-me')
        }
        if (upgraded && buffer.toString('utf8').includes('echo-me')) {
          clearTimeout(timer)
          socket.destroy()
          resolve(header)
        }
      })
      socket.on('error', (error) => {
        clearTimeout(timer)
        reject(error)
      })
    })
    assert.match(result, /^HTTP\/1\.1 101/)
    assert.ok(upstreamSeen)
    assert.equal(upstreamSeen.url, '/api/remote.mux')
    assert.equal(upstreamSeen.headers.cookie, 'session=abc')
    assert.equal(upstreamSeen.headers.upgrade, 'websocket')
    assert.match(upstreamSeen.headers.origin, /127\.0\.0\.1/)
  } finally {
    await close(server)
    await close(upstream)
    await rm(root, { recursive: true, force: true })
  }
})

test('custom route/apiRoute config and upstream path joining', async () => {
  const { root, dist } = await makeDist()
  const host = createHost()
  try {
    apply(host.ctx, { distDir: dist, legacyDir: join(root, 'no-legacy'), route: '/old', apiRoute: '/old-api', apiPrefix: '' })
    assert.ok(host.routes.has('prefix:/old'))
    assert.ok(host.routes.has('prefix:/old-api'))
    assert.ok(host.upgrades.has('/old-api/remote.mux'))
    assert.equal(joinUpstreamPath('/api', '/session/list'), '/api/session/list')
    assert.equal(joinUpstreamPath('/api', ''), '/api')
    assert.equal(joinUpstreamPath('', '/sse'), '/sse')
    assert.equal(joinUpstreamPath('/', '/sse'), '/sse')
  } finally {
    host.dispose()
    await rm(root, { recursive: true, force: true })
  }
})
