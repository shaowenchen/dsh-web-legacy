// HTTP + SSE + WebSocket proxy from /legacy-api to DSH's /api (or a
// configured dsh-webapi bridge). Request/response bodies are streamed with
// backpressure; SSE responses are never buffered.
import http from 'node:http'
import https from 'node:https'

const HOP_BY_HOP = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'trailers',
  'transfer-encoding',
  'upgrade',
])

const UPGRADE_SKIP_REQUEST_HEADERS = new Set([
  'accept-encoding',
])

export function joinUpstreamPath(apiPrefix, rest) {
  const prefix = apiPrefix === '/' ? '' : String(apiPrefix || '').replace(/\/+$/, '')
  const suffix = String(rest || '')
  if (!suffix || suffix === '/') return prefix || '/'
  return prefix + (suffix.charAt(0) === '/' ? suffix : '/' + suffix)
}

export function upstreamBase(config, webServer) {
  const explicit = typeof config.apiBase === 'string' ? config.apiBase.trim() : ''
  if (explicit) {
    const parsed = new URL(explicit)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('apiBase must use http:// or https://')
    }
    return { url: parsed, auto: false }
  }
  const port = webServer && webServer.port
  if (!port) throw new Error('local DSH listener port is not available yet')
  const protocol = webServer.protocol === 'https:' ? 'https:' : 'http:'
  return { url: new URL(protocol + '//127.0.0.1:' + port), auto: true }
}

export function requestTarget(base, path) {
  const basePath = base.url.pathname && base.url.pathname !== '/' ? base.url.pathname.replace(/\/+$/, '') : ''
  return basePath + path
}

export function connectionOptions(base, config) {
  const url = base.url
  const isHttps = url.protocol === 'https:'
  const options = {
    protocol: url.protocol,
    hostname: url.hostname,
    port: url.port ? Number(url.port) : (isHttps ? 443 : 80),
    method: 'GET',
    agent: false,
  }
  if (isHttps) {
    // Automatic loopback forwarding may meet DSH's own self-signed listener
    // certificate; explicit apiBase keeps verification unless asked otherwise.
    options.rejectUnauthorized = base.auto ? false : config.tlsInsecure !== true
  }
  return options
}

export function copyRequestHeaders(incoming, config, base, forUpgrade) {
  const headers = {}
  for (const key of Object.keys(incoming || {})) {
    const value = incoming[key]
    if (value === undefined) continue
    if (!forUpgrade && HOP_BY_HOP.has(key)) continue
    if (forUpgrade && UPGRADE_SKIP_REQUEST_HEADERS.has(key)) continue
    headers[key] = value
  }
  if (!forUpgrade && headers['content-length'] === undefined && headers['transfer-encoding'] !== undefined) {
    delete headers['transfer-encoding']
  }
  if (forUpgrade) {
    delete headers['content-length']
    headers.connection = incoming.connection || 'Upgrade'
    headers.upgrade = incoming.upgrade || 'websocket'
  } else {
    // Ask the upstream for an identity body so compression middleware never
    // sits between a streaming producer and this proxy.
    headers['accept-encoding'] = 'identity'
  }
  if (config.preserveHost === false) headers.host = base.url.host
  return headers
}

function writeSocketError(socket, status, statusText, message) {
  if (!socket || socket.destroyed) return
  const body = Buffer.from(message || statusText, 'utf8')
  socket.end(
    'HTTP/1.1 ' + status + ' ' + statusText + '\r\n' +
    'Connection: close\r\n' +
    'Cache-Control: no-store\r\n' +
    'Content-Type: text/plain; charset=utf-8\r\n' +
    'Content-Length: ' + body.length + '\r\n\r\n' + body
  )
}

/**
 * Build the /legacy-api HTTP/SSE handler.
 * @param {{ config: object, webServer: any, route: string, logger?: any }} options
 */
export function createApiProxy(options) {
  const { config, webServer, route, logger } = options
  const warn = function (message) {
    if (logger && typeof logger.warn === 'function') logger.warn(message)
    else if (typeof console !== 'undefined') console.warn(message)
  }

  return function handleApi(req, res) {
    let base
    try {
      base = upstreamBase(config, webServer)
    } catch (error) {
      res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
      res.end('legacy api upstream unavailable: ' + error.message)
      return
    }
    let url
    try {
      url = new URL(req.url || '/', 'http://localhost')
    } catch (error) {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' })
      res.end('bad request')
      return
    }
    const rest = url.pathname === route ? '' : url.pathname.slice(route.length)
    const targetPath = requestTarget(base, joinUpstreamPath(config.apiPrefix, rest)) + (url.search || '')
    const headers = copyRequestHeaders(req.headers, config, base, false)
    const transport = base.url.protocol === 'https:' ? https : http
    const requestOptions = connectionOptions(base, config)
    requestOptions.method = req.method || 'GET'
    requestOptions.path = targetPath
    requestOptions.headers = headers

    const upstream = transport.request(requestOptions, function (upstreamRes) {
      const status = upstreamRes.statusCode || 502
      const contentType = String(upstreamRes.headers['content-type'] || '')
      const isSse = /^text\/event-stream(?:;|$)/i.test(contentType)
      const responseHeaders = {}
      for (const key of Object.keys(upstreamRes.headers)) {
        const value = upstreamRes.headers[key]
        if (value === undefined) continue
        if (HOP_BY_HOP.has(key)) continue
        responseHeaders[key] = value
      }
      responseHeaders['x-accel-buffering'] = 'no'
      if (isSse) {
        responseHeaders['cache-control'] = 'no-cache, no-transform'
        if (!responseHeaders['content-type']) responseHeaders['content-type'] = 'text/event-stream; charset=utf-8'
      }
      res.writeHead(status, responseHeaders)
      if (isSse) {
        try { res.flushHeaders() } catch (error) { /* socket without flush support */ }
        if (res.socket && !res.socket.destroyed) {
          try { res.socket.setNoDelay(true) } catch (error) { /* ignore */ }
          try { res.socket.setTimeout(0) } catch (error) { /* ignore */ }
        }
      }
      upstreamRes.on('data', function (chunk) {
        if (res.destroyed || res.writableEnded) {
          upstreamRes.destroy()
          return
        }
        if (!res.write(chunk)) {
          upstreamRes.pause()
          res.once('drain', function () { upstreamRes.resume() })
        }
      })
      upstreamRes.on('end', function () {
        if (!res.writableEnded) res.end()
      })
      upstreamRes.on('aborted', function () {
        if (!res.writableEnded) res.destroy()
      })
      upstreamRes.on('error', function () {
        if (!res.writableEnded) res.destroy()
      })
    })

    upstream.on('error', function (error) {
      warn('[dsh-web-legacy] proxy error ' + (req.method || 'GET') + ' ' + (req.url || '') + ': ' + error.message)
      if (!res.headersSent) {
        res.writeHead(502, {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'no-store',
          'x-accel-buffering': 'no',
        })
        res.end('legacy api proxy error: ' + error.message)
      } else if (!res.writableEnded) {
        res.destroy()
      }
    })
    upstream.on('timeout', function () {
      upstream.destroy(new Error('upstream timeout'))
    })
    req.on('aborted', function () {
      upstream.destroy()
    })
    res.on('close', function () {
      if (!res.writableEnded) upstream.destroy()
    })
    req.pipe(upstream)
  }
}

/**
 * Build the exact-path WebSocket upgrade proxy for the Remote mux stream.
 * @param {{ config: object, webServer: any, route: string, muxPath: string, logger?: any }} options
 */
export function createUpgradeProxy(options) {
  const { config, webServer, route, muxPath, logger } = options
  const warn = function (message) {
    if (logger && typeof logger.warn === 'function') logger.warn(message)
    else if (typeof console !== 'undefined') console.warn(message)
  }

  return function handleUpgrade(req, socket, head) {
    let base
    try {
      base = upstreamBase(config, webServer)
    } catch (error) {
      writeSocketError(socket, 502, 'Bad Gateway', 'legacy api upstream unavailable: ' + error.message)
      return
    }
    let url
    try {
      url = new URL(req.url || '/', 'http://localhost')
    } catch (error) {
      socket.destroy()
      return
    }
    const rest = url.pathname === route ? muxPath : url.pathname.slice(route.length)
    const targetPath = requestTarget(base, joinUpstreamPath(config.apiPrefix, rest)) + (url.search || '')
    const headers = copyRequestHeaders(req.headers, config, base, true)
    const transport = base.url.protocol === 'https:' ? https : http
    const requestOptions = connectionOptions(base, config)
    requestOptions.method = 'GET'
    requestOptions.path = targetPath
    requestOptions.headers = headers

    const upstream = transport.request(requestOptions)
    let upgraded = false

    upstream.on('upgrade', function (upstreamRes, upstreamSocket, upstreamHead) {
      upgraded = true
      if (socket.destroyed) {
        upstreamSocket.destroy()
        return
      }
      let raw = 'HTTP/1.1 101 Switching Protocols\r\n'
      const rawHeaders = upstreamRes.rawHeaders || []
      for (let i = 0; i < rawHeaders.length; i += 2) {
        raw += rawHeaders[i] + ': ' + rawHeaders[i + 1] + '\r\n'
      }
      raw += '\r\n'
      try {
        socket.write(raw)
        if (upstreamHead && upstreamHead.length) socket.write(upstreamHead)
        if (head && head.length) upstreamSocket.write(head)
      } catch (error) {
        upstreamSocket.destroy()
        socket.destroy()
        return
      }
      const cleanup = function () {
        try { socket.destroy() } catch (error) { /* ignore */ }
        try { upstreamSocket.destroy() } catch (error) { /* ignore */ }
      }
      socket.on('error', cleanup)
      upstreamSocket.on('error', cleanup)
      socket.on('close', cleanup)
      upstreamSocket.on('close', cleanup)
      upstreamSocket.pipe(socket)
      socket.pipe(upstreamSocket)
    })

    upstream.on('response', function (upstreamRes) {
      // Non-101 answer (for example 401 from the upstream auth fence): relay it.
      let raw = 'HTTP/1.1 ' + (upstreamRes.statusCode || 502) + ' ' + (upstreamRes.statusMessage || 'Bad Gateway') + '\r\n'
      const rawHeaders = upstreamRes.rawHeaders || []
      for (let i = 0; i < rawHeaders.length; i += 2) {
        raw += rawHeaders[i] + ': ' + rawHeaders[i + 1] + '\r\n'
      }
      raw += '\r\n'
      try { socket.write(raw) } catch (error) { socket.destroy(); return }
      upstreamRes.pipe(socket)
      upstreamRes.on('end', function () { socket.end() })
      upstreamRes.on('error', function () { socket.destroy() })
    })

    upstream.on('error', function (error) {
      warn('[dsh-web-legacy] upgrade proxy error ' + (req.url || '') + ': ' + error.message)
      if (!upgraded) writeSocketError(socket, 502, 'Bad Gateway', 'legacy mux proxy error: ' + error.message)
      else socket.destroy()
    })
    socket.on('error', function () {
      if (!upgraded) upstream.destroy()
    })
    socket.on('close', function () {
      if (!upgraded && !upstream.destroyed) upstream.destroy()
    })
    upstream.end()
  }
}
