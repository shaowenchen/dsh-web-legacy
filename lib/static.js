// Static file responder for the offline-built legacy frontend.
// The handler owns GET/HEAD only, confines every path to distDir, and falls
// back to index.html for SPA (non-asset) routes.
import { createReadStream, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
}

export function contentTypeFor(filePath) {
  return MIME[extname(filePath).toLowerCase()] || 'application/octet-stream'
}

function sendText(res, status, text, headers) {
  const body = Buffer.from(text, 'utf8')
  res.writeHead(status, Object.assign({
    'content-type': 'text/plain; charset=utf-8',
    'content-length': body.length,
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  }, headers || {}))
  res.end(body)
}

export function isFile(filePath) {
  try {
    return statSync(filePath).isFile()
  } catch (error) {
    return false
  }
}

function cacheControlFor(filePath, distDir) {
  const relative = filePath.slice(distDir.length + 1).split(sep).join('/')
  if (relative === 'index.html') return 'no-cache'
  if (relative.startsWith('assets/') && /-[A-Za-z0-9_-]{6,}\.[A-Za-z0-9]+$/.test(relative)) {
    return 'public, max-age=31536000, immutable'
  }
  return 'no-cache'
}

export function serveFile(req, res, filePath, distDir, status) {
  let stats
  try {
    stats = statSync(filePath)
  } catch (error) {
    sendText(res, 404, 'not found')
    return
  }
  if (!stats.isFile()) {
    sendText(res, 404, 'not found')
    return
  }
  const headers = {
    'content-type': contentTypeFor(filePath),
    'content-length': stats.size,
    'cache-control': cacheControlFor(filePath, distDir),
    'x-content-type-options': 'nosniff',
  }
  if (status !== undefined) headers['x-legacy-fallback'] = 'index'
  res.writeHead(status || 200, headers)
  if ((req.method || 'GET') === 'HEAD') {
    res.end()
    return
  }
  const stream = createReadStream(filePath)
  stream.on('error', function () {
    if (!res.headersSent) sendText(res, 500, 'read error')
    else res.destroy()
  })
  res.on('close', function () {
    stream.destroy()
  })
  stream.pipe(res)
}

/**
 * Build the /legacy handler.
 * @param {{ distDir: string, route: string }} options
 * @returns {(req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => void}
 */
export function createStaticHandler(options) {
  const distDir = resolve(options.distDir)
  const route = options.route
  const indexHtmlPath = resolve(distDir, 'index.html')

  return function handleStatic(req, res) {
    const method = req.method || 'GET'
    if (method !== 'GET' && method !== 'HEAD') {
      sendText(res, 405, 'method not allowed', { allow: 'GET, HEAD' })
      return
    }
    let url
    try {
      url = new URL(req.url || '/', 'http://localhost')
    } catch (error) {
      sendText(res, 400, 'bad request')
      return
    }
    if (url.pathname === route) {
      res.writeHead(302, {
        location: route + '/' + (url.search || ''),
        'cache-control': 'no-store',
        'content-length': 0,
      })
      res.end()
      return
    }
    if (!url.pathname.startsWith(route + '/')) {
      sendText(res, 404, 'not found')
      return
    }
    let rest
    try {
      rest = decodeURIComponent(url.pathname.slice(route.length + 1))
    } catch (error) {
      sendText(res, 400, 'bad request')
      return
    }
    if (rest.indexOf('\0') !== -1) {
      sendText(res, 400, 'bad request')
      return
    }
    if (rest === '' || rest === 'index.html') {
      if (!isFile(indexHtmlPath)) {
        sendText(res, 503, 'legacy frontend dist/index.html is missing')
        return
      }
      serveFile(req, res, indexHtmlPath, distDir)
      return
    }
    const candidate = resolve(distDir, rest)
    if (candidate !== distDir && !candidate.startsWith(distDir + sep)) {
      sendText(res, 404, 'not found')
      return
    }
    if (isFile(candidate)) {
      serveFile(req, res, candidate, distDir)
      return
    }
    // SPA fallback only for extension-less routes; a missing .js/.css/.svg
    // must stay a 404 so a stale page cannot execute an HTML fallback.
    if (extname(rest) === '') {
      if (!isFile(indexHtmlPath)) {
        sendText(res, 503, 'legacy frontend dist/index.html is missing')
        return
      }
      serveFile(req, res, indexHtmlPath, distDir, 200)
      return
    }
    sendText(res, 404, 'not found')
  }
}
