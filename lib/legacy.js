// Official DSH Web UI served under /legacy/ for Safari 14 / iOS 14.
//
// The frontend is the real, version-matched DSH client: its prebuilt shell and
// every active dsh.client bundle are downleveled offline into
// <dsh-version>/ by tools/build-legacy.mjs. At request time this module
// only serves those prebuilt files, proxies the host's index HTML, and rewrites
// the page base/polyfill/boot-readiness snippet so the standard client can
// boot under the /legacy/ prefix without touching the root UI.
import http from 'node:http'
import https from 'node:https'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createReadStream } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { contentTypeFor, isFile, serveFile } from './static.js'
import { connectionOptions, copyRequestHeaders, requestTarget, upstreamBase } from './proxy.js'
import { legacyDebugOverlayScript } from './debug-overlay.js'
import { legacyViewportScript } from './viewport.js'
import { legacyAutoReloadScript } from './auto-reload.js'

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

const READY_SNIPPET = '(globalThis.__DSH_BOOT_READY__ ??= Promise.withResolvers()).resolve()'
const SITE_INSTANCE = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8)
const READY_FALLBACK = '(globalThis.__DSH_BOOT_READY__ = globalThis.__DSH_BOOT_READY__ || Promise.withResolvers()).resolve()'

function warn(logger, message) {
  try {
    if (logger && typeof logger.warn === 'function') logger.warn(message)
  } catch (error) { /* ignore */ }
  try {
    if (typeof console !== 'undefined' && typeof console.warn === 'function') console.warn(message)
  } catch (error) { /* ignore */ }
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

function serveBody(req, res, status, body, headers) {
  res.writeHead(status, Object.assign({
    'content-length': body.length,
    'x-content-type-options': 'nosniff',
  }, headers || {}))
  if ((req.method || 'GET') === 'HEAD') res.end()
  else res.end(body)
}

function serveScript(req, res, body, cacheControl) {
  serveBody(req, res, 200, body, {
    'content-type': 'text/javascript; charset=utf-8',
    'cache-control': cacheControl || 'public, max-age=31536000, immutable',
  })
}

function requestIndexHtml(req, config, webServer, logger) {
  return new Promise((resolvePromise, reject) => {
    let base
    try {
      base = upstreamBase(config, webServer)
    } catch (error) {
      reject(error)
      return
    }
    const transport = base.url.protocol === 'https:' ? https : http
    const options = connectionOptions(base, config)
    options.method = 'GET'
    options.path = requestTarget(base, '/')
    options.headers = copyRequestHeaders(req.headers, config, base, false)
    const upstream = transport.request(options, (upstreamRes) => {
      const chunks = []
      let size = 0
      upstreamRes.on('data', (chunk) => {
        size += chunk.length
        if (size > 8 * 1024 * 1024) {
          upstream.destroy(new Error('upstream index is too large'))
          return
        }
        chunks.push(chunk)
      })
      upstreamRes.on('end', () => {
        resolvePromise({
          status: upstreamRes.statusCode || 502,
          headers: upstreamRes.headers || {},
          body: Buffer.concat(chunks),
        })
      })
      upstreamRes.on('error', reject)
    })
    upstream.on('error', (error) => {
      warn(logger, '[dsh-web-legacy] index proxy error: ' + error.message)
      reject(error)
    })
    upstream.on('timeout', () => upstream.destroy(new Error('upstream index timeout')))
    upstream.setTimeout(15000)
    upstream.end()
  })
}

function forwardPluginsRequest(req, res, config, webServer, upstreamPath, logger) {
  let base
  try {
    base = upstreamBase(config, webServer)
  } catch (error) {
    sendText(res, 502, 'legacy upstream unavailable: ' + error.message)
    return
  }
  const transport = base.url.protocol === 'https:' ? https : http
  const options = connectionOptions(base, config)
  options.method = req.method || 'GET'
  options.path = requestTarget(base, upstreamPath)
  options.headers = copyRequestHeaders(req.headers, config, base, false)
  const upstream = transport.request(options, (upstreamRes) => {
    const headers = {}
    for (const key of Object.keys(upstreamRes.headers)) {
      if (HOP_BY_HOP.has(key)) continue
      const value = upstreamRes.headers[key]
      if (value !== undefined) headers[key] = value
    }
    res.writeHead(upstreamRes.statusCode || 502, headers)
    upstreamRes.on('error', () => { if (!res.writableEnded) res.destroy() })
    upstreamRes.pipe(res)
  })
  upstream.on('error', (error) => {
    warn(logger, '[dsh-web-legacy] plugin asset proxy error ' + (req.url || '') + ': ' + error.message)
    if (!res.headersSent) sendText(res, 502, 'legacy plugin asset proxy error: ' + error.message)
    else if (!res.writableEnded) res.destroy()
  })
  req.on('aborted', () => upstream.destroy())
  res.on('close', () => { if (!res.writableEnded) upstream.destroy() })
  req.pipe(upstream)
}

function rewriteIndexHtml(html, route, buildId, version, debugOverlay) {
  let out = html
  // Browsers fetch the web manifest without credentials; through the relay
  // that becomes an anonymous request and a noisy 401. The legacy page does
  // not need PWA installation metadata, so drop the link.
  out = out.replace(/<link\b[^>]*\brel=["']manifest["'][^>]*>\s*/gi, '')
  const baseHref = route + '/'
  const baseTag = '<base href="' + baseHref + '">'
  if (/<base\b[^>]*>/i.test(out)) out = out.replace(/<base\b[^>]*>/i, baseTag)
  else out = out.replace(/<head(?:\s[^>]*)?>/i, (open) => open + baseTag)
  const suffix = buildId ? '?v=' + encodeURIComponent(buildId) : ''
  const debugConfig = {
    route: route,
    buildId: buildId || '',
    version: version || '',
  }
  const viewportScript = legacyViewportScript().replace(/<\/script/gi, '<\\/script')
  const scriptId = createHash('sha256')
    .update(viewportScript)
    .update(legacyDebugOverlayScript(debugConfig))
    .digest('hex')
    .slice(0, 8)
  debugConfig.scriptId = scriptId
  const debugScript = debugOverlay === true
    ? legacyDebugOverlayScript(debugConfig).replace(/<\/script/gi, '<\\/script')
    : ''
  const autoReloadScript = legacyAutoReloadScript({
    route: route,
    buildId: buildId || '',
    instance: SITE_INSTANCE,
  }).replace(/<\/script/gi, '<\\/script')
  out = out.replace(
    /<head(?:\s[^>]*)?>/i,
    (open) => open +
      '<script src="' + route + '/assets/legacy-polyfills.js' + suffix + '"></script>' +
      '<script>' + viewportScript + '</script>' +
      (debugScript ? '<script>' + debugScript + '</script>' : '') +
      '<script>' + autoReloadScript + '</script>',
  )
  if (buildId) {
    // The host revisions describe the original packages, not our rebuilt
    // artifacts. Key every plugin URL and the boot graph on the artifact build
    // id so a rebuilt legacy directory busts immutable browser caches.
    out = out.replace(/(\brev=)([A-Za-z0-9_.-]+)/g, '$1' + buildId)
    out = out.replace(/((?:src|href)="\.?\/?assets\/[^"?]+)(?=")/g, '$1' + suffix)
  }
  out = out.replace(READY_SNIPPET, READY_FALLBACK)
  return out
}

/**
 * Create the route handlers for the parity legacy UI.
 * @param {{ route: string, artifactDir: string, loginHtmlPath: string, config: object, webServer: any, logger?: any }} options
 */
export function createLegacySiteHandlers(options) {
  const route = options.route
  const artifactDir = resolve(options.artifactDir)
  const shellDir = resolve(artifactDir, 'shell')
  const pluginsDir = resolve(artifactDir, 'plugins')
  const loginHtml = readFileSync(options.loginHtmlPath, 'utf8')
  const loginBody = Buffer.from(loginHtml, 'utf8')
  const buildId = typeof options.buildId === 'string' ? options.buildId : ''
  const debugOverlayOption = options.debugOverlay
  let manifestMtime = -1
  let observedBuildId = buildId

  function debugOverlayEnabled() {
    if (typeof debugOverlayOption === 'function') {
      try { return debugOverlayOption() === true } catch (error) { return false }
    }
    return debugOverlayOption === true
  }

  // Re-read the artifact manifest when it changes so rebuilding <version>
  // immediately changes every cache-busted URL without reloading the plugin.
  function currentBuildId() {
    try {
      const manifestPath = join(artifactDir, 'manifest.json')
      const mtime = statSync(manifestPath).mtimeMs
      if (mtime !== manifestMtime) {
        const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
        if (manifest && typeof manifest.buildId === 'string' && manifest.buildId) {
          observedBuildId = manifest.buildId
        }
        manifestMtime = mtime
      }
    } catch (error) {
      // fall back to the build id captured at activation
    }
    return observedBuildId || buildId
  }

  function cacheControlForRequest(raw) {
    const activeBuildId = currentBuildId()
    if (!activeBuildId) return 'public, max-age=31536000, immutable'
    const match = /[?&]rev=([^&#]+)/.exec(raw)
    if (match && decodeURIComponent(match[1]) === activeBuildId) return 'public, max-age=31536000, immutable'
    // HMR graph updates carry the host's own revision; keep those uncached so
    // an artifacts rebuild can never be masked by a stale immutable response.
    return 'no-cache'
  }

  async function serveIndex(req, res) {
    let response
    try {
      response = await requestIndexHtml(req, options.config, options.webServer, options.logger)
    } catch (error) {
      sendText(res, 502, 'legacy index unavailable: ' + (error && error.message ? error.message : String(error)))
      return
    }
    if (response.status === 401) {
      serveBody(req, res, 200, loginBody, {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
      })
      return
    }
    if (response.status !== 200) {
      const body = response.body.length > 0 ? response.body : Buffer.from('upstream index returned HTTP ' + response.status)
      res.writeHead(response.status, {
        'content-type': response.headers['content-type'] || 'text/plain; charset=utf-8',
        'content-length': body.length,
        'cache-control': 'no-store',
      })
      if ((req.method || 'GET') === 'HEAD') res.end()
      else res.end(body)
      return
    }
    const html = rewriteIndexHtml(
      response.body.toString('utf8'),
      route,
      currentBuildId(),
      options.dshVersion || '',
      debugOverlayEnabled(),
    )
    const body = Buffer.from(html, 'utf8')
    serveBody(req, res, 200, body, {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
    })
  }

  function handleSite(req, res) {
    const method = req.method || 'GET'
    if (method !== 'GET' && method !== 'HEAD') {
      sendText(res, 405, 'method not allowed', { allow: 'GET, HEAD' })
      return
    }
    let url
    try { url = new URL(req.url || '/', 'http://localhost') } catch (error) { sendText(res, 400, 'bad request'); return }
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
    try { rest = decodeURIComponent(url.pathname.slice(route.length + 1)) } catch (error) { sendText(res, 400, 'bad request'); return }
    if (rest.indexOf('\0') !== -1) { sendText(res, 400, 'bad request'); return }
    if (rest === '' || rest === 'index.html') {
      serveIndex(req, res)
      return
    }
    if (rest === '__version') {
      const body = Buffer.from(JSON.stringify({ buildId: currentBuildId(), instance: SITE_INSTANCE }))
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'content-length': body.length,
      })
      if (method === 'HEAD') res.end()
      else res.end(body)
      return
    }
    const candidate = resolve(shellDir, rest)
    if (candidate !== shellDir && !candidate.startsWith(shellDir + sep)) {
      sendText(res, 404, 'not found')
      return
    }
    if (isFile(candidate)) {
      serveFile(req, res, candidate, shellDir)
      return
    }
    if (extname(rest) !== '') {
      sendText(res, 404, 'not found')
      return
    }
    serveIndex(req, res)
  }

  function handlePlugins(req, res) {
    const method = req.method || 'GET'
    if (method !== 'GET' && method !== 'HEAD') {
      sendText(res, 405, 'method not allowed', { allow: 'GET, HEAD' })
      return
    }
    const routePlugins = route + '/plugins'
    const rawUrl = req.url || ''
    if (!rawUrl.startsWith(routePlugins)) {
      sendText(res, 404, 'not found')
      return
    }
    const rest = rawUrl.slice(routePlugins.length)
    // Combo URL: /legacy/plugins/??id1/client.js,id2/client.js&rev=<rev>
    if (rest.startsWith('/??')) {
      const combo = rest.slice('/??'.length)
      const revAt = combo.indexOf('&rev=')
      const resources = (revAt === -1 ? combo : combo.slice(0, revAt)).split(',')
      const parts = []
      for (const resource of resources) {
        if (!resource.endsWith('/client.js')) {
          sendText(res, 404, 'legacy bundle not found: ' + resource)
          return
        }
        const id = resource.slice(0, -'/client.js'.length)
        const file = resolve(pluginsDir, id, 'client.js')
        if (!(file === pluginsDir || file.startsWith(pluginsDir + sep)) || !isFile(file)) {
          warn(options.logger, '[dsh-web-legacy] missing legacy bundle for ' + id + '; run tools/build-legacy.mjs for DSH ' + (options.dshVersion || '?'))
          sendText(res, 404, 'legacy bundle not prepared: ' + id)
          return
        }
        parts.push(readFileSync(file))
      }
      const body = Buffer.concat(parts.flatMap((part, index) => index === 0 ? [part] : [Buffer.from('\n'), part]))
      serveScript(req, res, body, cacheControlForRequest(rest))
      return
    }
    if (!rest.startsWith('/')) {
      sendText(res, 404, 'not found')
      return
    }
    const questionAt = rest.indexOf('?')
    const rawPath = rest.slice(1, questionAt === -1 ? undefined : questionAt)
    const query = questionAt === -1 ? '' : rest.slice(questionAt)
    const segments = rawPath.split('/').map((segment) => {
      try { return decodeURIComponent(segment) } catch (error) { return segment }
    })
    if (segments.some(segment => segment === '..' || segment === '.')) {
      sendText(res, 404, 'not found')
      return
    }
    const scoped = segments[0] && segments[0].charAt(0) === '@'
    const id = scoped ? (segments[0] + '/' + (segments[1] || '')) : (segments[0] || '')
    const fileName = (scoped ? segments.slice(2) : segments.slice(1)).join('/')
    if (id && fileName) {
      const artifact = resolve(pluginsDir, id, fileName)
      if ((artifact === pluginsDir || artifact.startsWith(pluginsDir + sep)) && isFile(artifact)) {
        // Prebuilt legacy chunk (client.*.js) or other transformed file.
        const body = readFileSync(artifact)
        serveScript(req, res, body, cacheControlForRequest(query || rest))
        return
      }
    }
    // Package assets (icons, fonts) are not syntax-sensitive: proxy them from
    // the host's original /plugins route.
    forwardPluginsRequest(req, res, options.config, options.webServer, '/plugins' + rest, options.logger)
  }

  return { handleSite, handlePlugins }
}

/**
 * Serve a prebuilt artifact file with immutable cache control.
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 * @param {string} filePath
 */
export function serveImmutableArtifact(req, res, filePath, rootDir) {
  let stats
  try { stats = statSync(filePath) } catch (error) { sendText(res, 404, 'not found'); return }
  if (!stats.isFile()) { sendText(res, 404, 'not found'); return }
  res.writeHead(200, {
    'content-type': contentTypeFor(filePath),
    'content-length': stats.size,
    'cache-control': 'public, max-age=31536000, immutable',
    'x-content-type-options': 'nosniff',
  })
  if ((req.method || 'GET') === 'HEAD') { res.end(); return }
  const stream = createReadStream(filePath)
  stream.on('error', () => { if (!res.headersSent) sendText(res, 500, 'read error'); else res.destroy() })
  res.on('close', () => stream.destroy())
  stream.pipe(res)
}
