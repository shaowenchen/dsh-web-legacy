import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { runInNewContext } from 'node:vm'
import { apply, Config } from '../lib/index.js'

function createHost() {
  const routes = new Map()
  const upgrades = new Map()
  const indexTransforms = []
  const requestListeners = []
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
    tapIndex(transform) {
      indexTransforms.push(transform)
      return () => {
        const index = indexTransforms.indexOf(transform)
        if (index !== -1) indexTransforms.splice(index, 1)
      }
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
    on(name, listener, options = {}) {
      if (name !== 'webserver/request') return () => {}
      if (options.prepend) requestListeners.unshift(listener)
      else requestListeners.push(listener)
      return () => {
        const index = requestListeners.indexOf(listener)
        if (index !== -1) requestListeners.splice(index, 1)
      }
    },
  }
  return {
    ctx, routes, upgrades, indexTransforms, requestListeners, logs,
    dispose() { for (let i = disposers.length - 1; i >= 0; i--) disposers[i]() },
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
  let listenerIndex = 0
  const next = () => {
    const listener = host.requestListeners[listenerIndex++]
    if (listener) return Promise.resolve(listener(req, res, next))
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
    if (!route) { res.writeHead(404); res.end('no route'); return undefined }
    return Promise.resolve(route.handler(req, res, undefined))
  }
  return Promise.resolve(next()).catch((error) => {
    if (!res.headersSent) res.writeHead(500)
    res.end(String(error))
  })
}
function startHarness(host) {
  const server = track(http.createServer((req, res) => dispatch(host, req, res)))
  server.on('upgrade', (req, socket) => {
    const url = new URL(req.url || '/', 'http://localhost')
    const route = host.upgrades.get(url.pathname)
    if (!route) { socket.destroy(); return }
    Promise.resolve(route.handler(req, socket, Buffer.alloc(0), undefined)).catch(() => socket.destroy())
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
    if (sockets) for (const socket of sockets) { try { socket.destroy() } catch (error) { /* ignore */ } }
    try { server.closeAllConnections?.() } catch (error) { /* ignore */ }
    server.close(() => resolve())
  })
}
function request(port, path, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path, method: options.method || 'GET', headers: options.headers || {} }, (res) => {
      const chunks = []
      res.on('data', (chunk) => chunks.push(chunk))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString('utf8') }))
    })
    req.on('error', reject)
    if (options.body !== undefined) req.write(options.body)
    req.end()
  })
}

async function prepareFixture() {
  const root = await mkdtemp(join(tmpdir(), 'dsh-legacy-parity-'))
  const version = '9.9.9-legacy'
  // Fake DSH install exposing the runtime version through app-boot's manifest.
  const install = join(root, 'dsh')
  const appBoot = join(install, 'node_modules', '@deepseek-ai', 'dsh-app-boot')
  await mkdir(appBoot, { recursive: true })
  await writeFile(join(appBoot, 'package.json'), JSON.stringify({ name: '@deepseek-ai/dsh-app-boot', version }))
  await writeFile(join(install, 'package.json'), JSON.stringify({ name: '@deepseek-ai/dsh', version }))

  const legacyDir = join(root, 'legacy')
  const versionDir = join(legacyDir, version)
  await mkdir(join(versionDir, 'shell', 'assets'), { recursive: true })
  await mkdir(join(versionDir, 'plugins', 'demo'), { recursive: true })
  await writeFile(join(versionDir, 'manifest.json'), JSON.stringify({
    schemaVersion: 1, dshVersion: version, buildId: 'test', target: 'ios14-safari14',
    shell: { dir: 'shell', polyfills: 'assets/legacy-polyfills.js' },
    plugins: { demo: { version: '1.0.0', entryArtifact: 'client.js', chunks: ['client.chunk.js'] } },
  }))
  await writeFile(join(versionDir, 'shell', 'assets', 'legacy-polyfills.js'), 'globalThis.__polyfilled = true')
  await writeFile(join(versionDir, 'plugins', 'demo', 'client.js'), 'window.__ModuleLoader__.load({id:"demo"})')
  await writeFile(join(versionDir, 'plugins', 'demo', 'client.chunk.js'), 'window.__ModuleLoader__.load({id:"demo/chunk"})')

  const upstreamSeen = []
  const upstream = http.createServer((req, res) => {
    upstreamSeen.push({ url: req.url, headers: req.headers })
    if (req.url === '/') {
      if (req.headers.cookie !== 'session=abc') {
        res.writeHead(401, { 'content-type': 'text/plain' })
        res.end('unauthorized')
        return
      }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      res.end(
        '<!doctype html><html><head><base href="./">' +
        '<script>window.__bootScript = true</script></head>' +
        '<body><div id="root"></div>' +
        '<script>(globalThis.__DSH_BOOT_READY__ ??= Promise.withResolvers()).resolve()</script>' +
        '<script src="plugins/??demo/client.js&rev=1"></script></body></html>')
      return
    }
    if (req.url === '/plugins/demo/assets/icon.svg') {
      res.writeHead(200, { 'content-type': 'image/svg+xml' })
      res.end('<svg></svg>')
      return
    }
    if (req.url === '/api/echo') {
      const chunks = []
      req.on('data', (chunk) => chunks.push(chunk))
      req.on('end', () => {
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ url: req.url, cookie: req.headers.cookie, body: Buffer.concat(chunks).toString('utf8') }))
      })
      return
    }
    res.writeHead(404)
    res.end('upstream 404')
  })
  await listen(upstream)
  return { root, version, install, legacyDir, upstream, upstreamSeen, upstreamPort: upstream.address().port }
}

test('parity mode serves the official index rewritten for /legacy/, prebuilt bundles and proxies', async () => {
  const fixture = await prepareFixture()
  const previousInstall = process.env.DSH_INSTALL_DIR
  process.env.DSH_INSTALL_DIR = fixture.install
  const host = createHost()
  let server
  try {
    apply(host.ctx, {
      legacyDir: fixture.legacyDir,
      apiBase: 'http://127.0.0.1:' + fixture.upstreamPort,
      route: '/legacy',
    })
    assert.deepEqual([...host.routes.keys()].sort(), [
      'prefix:/legacy',
      'prefix:/legacy/api',
      'prefix:/legacy/plugins',
    ])
    assert.deepEqual([...host.upgrades.keys()], ['/legacy/api/remote.mux'])
    assert.ok(host.logs.some((entry) => entry.level === 'info' && entry.message.includes('parity UI for DSH ' + fixture.version)))
    assert.equal(host.indexTransforms.length, 1)
    server = await startHarness(host)
    const port = server.address().port

    // ?mode=legacy redirects the standard root entry to /legacy/ and preserves a token.
    const mode = await request(port, '/?mode=legacy')
    assert.equal(mode.status, 302)
    assert.equal(mode.headers.location, '/legacy/')
    const tokenMode = await request(port, '/?token=abc&mode=legacy')
    assert.equal(tokenMode.status, 302)
    assert.equal(tokenMode.headers.location, '/legacy/?token=abc')
    const root = await request(port, '/')
    assert.equal(root.status, 404)
    const otherRoute = await request(port, '/settings?mode=legacy')
    assert.equal(otherRoute.status, 404)

    // The injected index script keeps #legacy and adds ?mode=legacy as a fallback.
    const rendered = host.indexTransforms[0]('<html><head></head><body></body></html>')
    const injected = /<script>([\s\S]*?)<\/script>/.exec(rendered)
    assert.ok(injected, 'expected the redirect script to be injected into <head>')
    function redirectFor(pathname, search, hash) {
      let replaced
      runInNewContext(injected[1], {
        location: {
          pathname,
          search,
          hash,
          replace(target) { replaced = target },
        },
      })
      return replaced
    }
    assert.equal(redirectFor('/', '?mode=legacy', ''), '/legacy/')
    assert.equal(redirectFor('/', '?token=abc&mode=legacy', ''), '/legacy/')
    assert.equal(redirectFor('/', '', '#legacy'), '/legacy/')
    assert.equal(redirectFor('/', '', '#legacy/'), '/legacy/')
    assert.equal(redirectFor('/', '', ''), undefined)
    assert.equal(redirectFor('/legacy/', '?mode=legacy', ''), undefined)
    assert.equal(redirectFor('/settings', '?mode=legacy', ''), undefined)

    const redirect = await request(port, '/legacy')
    assert.equal(redirect.status, 302)
    assert.equal(redirect.headers.location, '/legacy/')

    // Unauthenticated upstream index -> embedded login page.
    const login = await request(port, '/legacy/')
    assert.equal(login.status, 200)
    assert.match(login.body, /DSH Legacy · 登录/)

    // Authenticated upstream index -> base/polyfill/READY rewrite.
    const page = await request(port, '/legacy/', { headers: { cookie: 'session=abc' } })
    assert.equal(page.status, 200)
    assert.match(page.headers['content-type'], /text\/html/)
    assert.ok(page.body.includes('<base href="/legacy/">'))
    assert.ok(page.body.includes('<script src="/legacy/assets/legacy-polyfills.js?v=test"></script>'))
    assert.ok(!page.body.includes('??='))
    assert.ok(page.body.includes('(globalThis.__DSH_BOOT_READY__ = globalThis.__DSH_BOOT_READY__ || Promise.withResolvers()).resolve()'))
    assert.ok(page.body.indexOf('legacy-polyfills.js') < page.body.indexOf('__bootScript'))
    assert.ok(!page.body.includes('__DSH_LEGACY_DEBUG__'))
    assert.ok(page.body.includes('__DSH_LEGACY_AUTO_RELOAD_INSTALLED__'))

    const versionInfo = await request(port, '/legacy/__version')
    assert.equal(versionInfo.status, 200)
    const versionJson = JSON.parse(versionInfo.body)
    assert.equal(versionJson.buildId, 'test')
    assert.equal(typeof versionJson.instance, 'string')

    const polyfills = await request(port, '/legacy/assets/legacy-polyfills.js')
    assert.equal(polyfills.status, 200)
    assert.ok(polyfills.body.includes('__polyfilled'))

    const combo = await request(port, '/legacy/plugins/??demo/client.js&rev=abc')
    assert.equal(combo.status, 200)
    assert.match(combo.headers['content-type'], /javascript/)
    assert.ok(combo.body.includes('window.__ModuleLoader__.load({id:"demo"})'))

    const chunk = await request(port, '/legacy/plugins/demo/client.chunk.js?rev=abc')
    assert.equal(chunk.status, 200)
    assert.ok(chunk.body.includes('demo/chunk'))

    const asset = await request(port, '/legacy/plugins/demo/assets/icon.svg')
    assert.equal(asset.status, 200)
    assert.equal(asset.body, '<svg></svg>')
    assert.ok(fixture.upstreamSeen.some((entry) => entry.url === '/plugins/demo/assets/icon.svg'))

    const missing = await request(port, '/legacy/plugins/??missing/client.js&rev=abc')
    assert.equal(missing.status, 404)

    const api = await request(port, '/legacy/api/echo', {
      method: 'POST',
      headers: { cookie: 'session=abc', 'content-type': 'text/plain' },
      body: 'hello-api',
    })
    assert.equal(api.status, 200)
    const apiBody = JSON.parse(api.body)
    assert.equal(apiBody.url, '/api/echo')
    assert.equal(apiBody.cookie, 'session=abc')
    assert.equal(apiBody.body, 'hello-api')

    host.dispose()
    assert.equal(host.routes.size, 0)
    assert.equal(host.upgrades.size, 0)
  } finally {
    await close(server)
    await close(fixture.upstream)
    if (previousInstall === undefined) delete process.env.DSH_INSTALL_DIR
    else process.env.DSH_INSTALL_DIR = previousInstall
    await rm(fixture.root, { recursive: true, force: true })
  }
})

test('debug overlay is off by default and follows the volatile plugin config', async () => {
  const fixture = await prepareFixture()
  const previousInstall = process.env.DSH_INSTALL_DIR
  process.env.DSH_INSTALL_DIR = fixture.install
  let debugEnabled = false
  const host = createHost()
  let server
  try {
    apply(host.ctx, {
      legacyDir: fixture.legacyDir,
      apiBase: 'http://127.0.0.1:' + fixture.upstreamPort,
      route: '/legacy',
      debugOverlay: { get: () => debugEnabled },
    })
    assert.equal(Config({}).debugOverlay.get(), false)
    server = await startHarness(host)
    const port = server.address().port

    const off = await request(port, '/legacy/', { headers: { cookie: 'session=abc' } })
    assert.equal(off.status, 200)
    assert.ok(!off.body.includes('dsh-legacy-debug-host'))
    assert.ok(!off.body.includes('__DSH_LEGACY_DEBUG__'))

    debugEnabled = true
    const on = await request(port, '/legacy/', { headers: { cookie: 'session=abc' } })
    assert.equal(on.status, 200)
    assert.ok(on.body.includes('dsh-legacy-debug-host'))
    assert.ok(on.body.includes('__DSH_LEGACY_DEBUG__'))
  } finally {
    await close(server)
    await close(fixture.upstream)
    if (previousInstall === undefined) delete process.env.DSH_INSTALL_DIR
    else process.env.DSH_INSTALL_DIR = previousInstall
    await rm(fixture.root, { recursive: true, force: true })
  }
})

test('version mismatch warns clearly and does not mount parity routes for another DSH version', async () => {
  const fixture = await prepareFixture()
  const previousInstall = process.env.DSH_INSTALL_DIR
  // Point at a different runtime version than the prepared artifact.
  await writeFile(join(fixture.install, 'package.json'), JSON.stringify({ name: '@deepseek-ai/dsh', version: '8.8.8' }))
  await writeFile(join(fixture.install, 'node_modules', '@deepseek-ai', 'dsh-app-boot', 'package.json'),
    JSON.stringify({ name: '@deepseek-ai/dsh-app-boot', version: '8.8.8' }))
  process.env.DSH_INSTALL_DIR = fixture.install
  const host = createHost()
  try {
    apply(host.ctx, {
      legacyDir: fixture.legacyDir,
      distDir: join(fixture.root, 'no-minimal-dist'),
      apiBase: 'http://127.0.0.1:' + fixture.upstreamPort,
    })
    assert.equal(host.routes.size, 0)
    const warning = host.logs.find((entry) => entry.level === 'warn' && entry.message.includes('no Safari 14 parity build for DSH 8.8.8'))
    assert.ok(warning, 'expected a version mismatch warning')
    assert.match(warning.message, /available: 9\.9\.9-legacy/)
  } finally {
    if (previousInstall === undefined) delete process.env.DSH_INSTALL_DIR
    else process.env.DSH_INSTALL_DIR = previousInstall
    await close(fixture.upstream)
    await rm(fixture.root, { recursive: true, force: true })
  }
})
