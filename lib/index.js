// dsh-web-legacy Host plugin.
//
// Preferred mode (parity): the installed DSH version's official web shell and
// every client plugin bundle are downleveled offline into <dsh-version>/
// by tools/build-legacy.mjs. Startup only checks for that version directory and
// mounts:
//   /legacy/            official index (host boot graph) rewritten for /legacy/
//   /legacy/plugins/    prebuilt Safari 14 client bundles/chunks (assets proxied)
//   /legacy/api/        HTTP + SSE proxy to DSH /api
//   /legacy/api/remote.mux  WebSocket mux proxy
// The root paths stay untouched.
//
// Fallback mode: when no versioned parity build exists but the old minimal
// web-legacy/dist/index.html is present, the previous /legacy/ + /legacy-api/
// handler is mounted with a warning. It never spawns vite/npm.
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import z from '@deepseek-ai/schemastery'
import { createStaticHandler } from './static.js'
import { createApiProxy, createUpgradeProxy } from './proxy.js'
import { createLegacySiteHandlers } from './legacy.js'

export const name = 'dsh-web-legacy'
export const inject = ['webServer']

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const DEFAULTS = {
  route: '/legacy',
  apiRoute: '/legacy-api',
  muxPath: '/remote.mux',
  distDir: '',
  legacyDir: '',
  apiBase: '',
  apiPrefix: '/api',
  preserveHost: true,
  tlsInsecure: false,
  debugOverlay: false,
}

export const Config = z.object({
  route: z.string().default(DEFAULTS.route).description('Legacy route prefix.'),
  apiRoute: z.string().default(DEFAULTS.apiRoute).description('Fallback API route prefix.'),
  muxPath: z.string().default(DEFAULTS.muxPath).description('WebSocket mux path below the API route.'),
  distDir: z.string().default('').description('Old minimal UI directory used only as a fallback.'),
  legacyDir: z.string().default('').description('Directory containing versioned legacy artifacts; defaults to the package root.'),
  apiBase: z.string().default('').description('Upstream origin for index, API and asset forwarding.'),
  apiPrefix: z.string().default(DEFAULTS.apiPrefix).description('Upstream API prefix.'),
  preserveHost: z.boolean().default(DEFAULTS.preserveHost).description('Keep the Host header when forwarding upstream.'),
  tlsInsecure: z.boolean().default(DEFAULTS.tlsInsecure).description('Skip TLS verification for an https upstream.'),
  debugOverlay: z.boolean().default(DEFAULTS.debugOverlay).volatile().description(
    'Show the floating in-page debug overlay on /legacy/; off by default. Reload the legacy page after changing. 在 /legacy/ 页面显示悬浮调试框；默认关闭，修改后刷新 legacy 页面生效。',
  ),
})

function log(ctx, level, message) {
  try {
    const logger = ctx && ctx.logger
    if (logger && typeof logger[level] === 'function') logger[level](message)
  } catch (error) {
    // logging must never break activation
  }
  try {
    if (level === 'warn' && typeof console !== 'undefined' && typeof console.warn === 'function') {
      console.warn(message)
    } else if (level === 'info' && typeof console !== 'undefined' && typeof console.info === 'function') {
      console.info(message)
    }
  } catch (error) {
    // console may be unavailable in embedded runtimes
  }
}

function normalizeRoute(value, fallback) {
  if (typeof value !== 'string' || !value.trim()) return fallback
  let route = value.trim()
  if (route.charAt(0) !== '/') route = '/' + route
  route = route.replace(/\/+$/, '')
  if (!route || route === '/') return fallback
  if (/[\s?#]/.test(route)) return fallback
  return route
}

function normalizeMuxPath(value) {
  if (typeof value !== 'string' || !value.trim()) return DEFAULTS.muxPath
  let path = value.trim()
  if (path.charAt(0) !== '/') path = '/' + path
  if (/[\s?#]/.test(path)) return DEFAULTS.muxPath
  return path.replace(/\/+$/, '') || DEFAULTS.muxPath
}

function resolvePackagePath(value, fallback) {
  if (typeof value !== 'string' || !value.trim()) return fallback
  const raw = value.trim()
  return isAbsolute(raw) ? raw : resolve(PACKAGE_ROOT, raw)
}

function readConfigField(config, key) {
  const field = config && typeof config === 'object' ? config[key] : undefined
  return field && typeof field.get === 'function' ? field.get() : field
}

function readConfigBoolean(config, key, fallback) {
  const value = readConfigField(config, key)
  return typeof value === 'boolean' ? value : fallback
}

function normalizeConfig(config) {
  const raw = config && typeof config === 'object' ? config : {}
  const route = normalizeRoute(readConfigField(raw, 'route'), DEFAULTS.route)
  let apiRoute = normalizeRoute(readConfigField(raw, 'apiRoute'), DEFAULTS.apiRoute)
  if (apiRoute === route) apiRoute = DEFAULTS.apiRoute === route ? route + '-api' : DEFAULTS.apiRoute
  const distDir = readConfigField(raw, 'distDir')
  const legacyDir = readConfigField(raw, 'legacyDir')
  const apiBase = readConfigField(raw, 'apiBase')
  const apiPrefix = readConfigField(raw, 'apiPrefix')
  return {
    route: route,
    apiRoute: apiRoute,
    muxPath: normalizeMuxPath(readConfigField(raw, 'muxPath')),
    distDir: resolvePackagePath(distDir, join(PACKAGE_ROOT, 'web-legacy', 'dist')),
    legacyDir: resolvePackagePath(legacyDir || process.env.DSH_WEB_LEGACY_DIR, PACKAGE_ROOT),
    apiBase: typeof apiBase === 'string' ? apiBase.trim() : DEFAULTS.apiBase,
    apiPrefix: typeof apiPrefix === 'string' ? apiPrefix.trim() : DEFAULTS.apiPrefix,
    preserveHost: readConfigBoolean(raw, 'preserveHost', DEFAULTS.preserveHost),
    tlsInsecure: readConfigBoolean(raw, 'tlsInsecure', DEFAULTS.tlsInsecure),
    debugOverlay: readConfigBoolean(raw, 'debugOverlay', DEFAULTS.debugOverlay),
  }
}

function readJsonSafe(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch (error) {
    return null
  }
}

function versionFromInstallDir(dir) {
  if (!dir) return ''
  const appBoot = join(dir, 'node_modules', '@deepseek-ai', 'dsh-app-boot', 'package.json')
  const appBootManifest = readJsonSafe(appBoot)
  if (appBootManifest && typeof appBootManifest.version === 'string' && appBootManifest.version) return appBootManifest.version
  const manifest = readJsonSafe(join(dir, 'package.json'))
  if (manifest && typeof manifest.version === 'string' && manifest.version) return manifest.version
  return ''
}

// Resolve the running DSH version the same way the host's compatibility
// checks do: prefer @deepseek-ai/dsh-app-boot's package version.
function detectDshVersion() {
  const seen = new Set()
  const tryDir = (dir) => {
    if (!dir) return ''
    const normalized = resolve(dir)
    if (seen.has(normalized)) return ''
    seen.add(normalized)
    return versionFromInstallDir(normalized)
  }
  let version = tryDir(process.env.DSH_INSTALL_DIR)
  if (version) return version

  if (process.argv[1]) {
    let entry = resolve(process.argv[1])
    try { entry = realpathSync(entry) } catch (error) { /* keep unresolved path */ }
    let cursor = dirname(entry)
    for (let i = 0; i < 10; i++) {
      version = tryDir(cursor)
      if (version) return version
      const parent = dirname(cursor)
      if (parent === cursor) break
      cursor = parent
    }
  }

  const anchors = []
  if (process.env.DSH_PROFILE_DIR) anchors.push(join(process.env.DSH_PROFILE_DIR, 'package.json'))
  anchors.push(join(process.cwd(), 'package.json'))
  for (const anchor of anchors) {
    if (!existsSync(anchor)) continue
    try {
      const req = createRequire(anchor)
      const resolved = req.resolve('@deepseek-ai/dsh-app-boot/package.json')
      const manifest = readJsonSafe(resolved)
      if (manifest && typeof manifest.version === 'string' && manifest.version) return manifest.version
    } catch (error) { /* try next */ }
    try {
      const req = createRequire(anchor)
      const resolved = req.resolve('@deepseek-ai/dsh/package.json')
      const manifest = readJsonSafe(resolved)
      if (manifest && typeof manifest.version === 'string' && manifest.version) return manifest.version
      const dir = dirname(resolved)
      version = versionFromInstallDir(dir)
      if (version) return version
    } catch (error) { /* try next */ }
  }
  try {
    const req = createRequire(import.meta.url)
    const resolved = req.resolve('@deepseek-ai/dsh-app-boot/package.json')
    const manifest = readJsonSafe(resolved)
    if (manifest && typeof manifest.version === 'string' && manifest.version) return manifest.version
  } catch (error) { /* unknown */ }
  return ''
}

function artifactUsable(versionDir) {
  const manifest = readJsonSafe(join(versionDir, 'manifest.json'))
  if (!manifest || typeof manifest.dshVersion !== 'string') return null
  const shellDir = join(versionDir, 'shell')
  const polyfills = join(shellDir, 'assets', 'legacy-polyfills.js')
  if (!existsSync(polyfills) || !statSync(shellDir).isDirectory()) return null
  return { manifest, shellDir, polyfills }
}

function resolveLegacyArtifact(legacyDir, dshVersion) {
  const versions = []
  try {
    for (const entry of readdirSync(legacyDir)) {
      const dir = join(legacyDir, entry)
      try {
        if (!statSync(dir).isDirectory()) continue
      } catch (error) { continue }
      if (artifactUsable(dir) !== null) versions.push(entry)
    }
  } catch (error) { /* no legacy directory yet */ }

  if (dshVersion) {
    const candidate = join(legacyDir, dshVersion)
    const usable = artifactUsable(candidate)
    if (usable !== null) return { version: dshVersion, dir: candidate, versions, manifest: usable.manifest }
    return { version: dshVersion, dir: null, versions }
  }
  if (versions.length === 1) {
    const version = versions[0]
    const dir = join(legacyDir, version)
    const usable = artifactUsable(dir)
    return { version, dir, versions, guessed: true, manifest: usable ? usable.manifest : null }
  }
  return { version: '', dir: null, versions }
}

function registerRoutes(ctx, registrations, label) {
  ctx.effect(function () {
    const disposers = []
    try {
      for (const registration of registrations) {
        if (registration.upgrade) disposers.push(ctx.webServer.registerUpgrade(registration.route))
        else disposers.push(ctx.webServer.register(registration.route))
      }
    } catch (error) {
      for (const dispose of disposers) {
        try { dispose() } catch (ignored) { /* ignore */ }
      }
      log(ctx, 'warn', '[dsh-web-legacy] could not register routes: ' + (error && error.message ? error.message : String(error)))
      return function () {}
    }
    log(ctx, 'info', label)
    return function () {
      for (let i = disposers.length - 1; i >= 0; i--) {
        try { disposers[i]() } catch (ignored) { /* ignore */ }
      }
    }
  }, 'dsh-web-legacy: routes')
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {object} [config]
 */
export function apply(ctx, config) {
  const resolved = normalizeConfig(config)
  const debugOverlayEnabled = () => readConfigBoolean(config, 'debugOverlay', DEFAULTS.debugOverlay)
  const webServer = ctx && ctx.webServer
  if (!webServer || typeof webServer.register !== 'function') {
    log(ctx, 'warn', '[dsh-web-legacy] webServer service is unavailable; /legacy routes were not registered')
    return
  }

  const dshVersion = detectDshVersion()
  const artifact = resolveLegacyArtifact(resolved.legacyDir, dshVersion)
  if (artifact.dir) {
    if (artifact.guessed) {
      log(ctx, 'warn', '[dsh-web-legacy] could not detect DSH version; using the only legacy build found: ' + artifact.version)
    }
    const loginHtmlPath = join(PACKAGE_ROOT, 'assets', 'login.html')
    if (!existsSync(loginHtmlPath)) {
      log(ctx, 'warn', '[dsh-web-legacy] login page asset missing at ' + loginHtmlPath + '; parity routes not registered')
      return
    }
    const site = createLegacySiteHandlers({
      route: resolved.route,
      artifactDir: artifact.dir,
      loginHtmlPath,
      config: resolved,
      webServer,
      logger: ctx.logger,
      dshVersion: artifact.version,
      buildId: artifact.manifest.buildId,
      debugOverlay: debugOverlayEnabled,
    })
    const apiRoute = resolved.route + '/api'
    const apiHandler = createApiProxy({
      config: resolved,
      webServer,
      route: apiRoute,
      logger: ctx.logger,
    })
    const upgradeHandler = createUpgradeProxy({
      config: resolved,
      webServer,
      route: apiRoute,
      muxPath: resolved.muxPath,
      logger: ctx.logger,
    })
    if (typeof webServer.tapIndex === 'function') {
      const redirectTarget = JSON.stringify(resolved.route + '/')
      const entryScript =
        '<script>(function(){try{' +
        'var target=' + redirectTarget + ';' +
        'var path=location.pathname;' +
        'var hash=location.hash;' +
        'var query=location.search||"";' +
        'var mode=/[?&]mode=legacy(?:&|$)/.test(query);' +
        'if(path==="/"&&(hash==="#legacy"||hash==="#legacy/"||mode)){location.replace(target)}' +
        '}catch(e){}})()</script>'
      ctx.effect(() => webServer.tapIndex((html) => html.replace(
        /<head(?:\s[^>]*)?>/i,
        (open) => open + entryScript,
      )), 'dsh-web-legacy: legacy entry redirect')
    }
    if (typeof ctx.on === 'function') {
      ctx.effect(() => ctx.on('webserver/request', async (request, response, next) => {
        try {
          const method = request.method || 'GET'
          if (method !== 'GET' && method !== 'HEAD') {
            await next()
            return
          }
          const url = new URL(request.url || '/', 'http://dsh.invalid')
          if (url.pathname !== '/' || !/[?&]mode=legacy(?:&|$)/.test(url.search)) {
            await next()
            return
          }
          const tokens = url.searchParams.getAll('token')
          let target = resolved.route + '/'
          if (tokens.length === 1 && tokens[0]) target += '?token=' + encodeURIComponent(tokens[0])
          response.writeHead(302, {
            location: target,
            'cache-control': 'no-store',
            'content-length': 0,
          })
          response.end()
        } catch (error) {
          await next()
        }
      }, { prepend: true }), 'dsh-web-legacy: ?mode=legacy entry redirect')
    }
    const registrations = [
      { route: { kind: 'prefix', path: resolved.route, handler: site.handleSite, auth: 'anonymous' } },
      { route: { kind: 'prefix', path: resolved.route + '/plugins', handler: site.handlePlugins, auth: 'anonymous' } },
      { route: { kind: 'prefix', path: apiRoute, handler: apiHandler, auth: 'required' } },
      { upgrade: true, route: { path: apiRoute + resolved.muxPath, handler: upgradeHandler, auth: 'required' } },
    ]
    const upstream = resolved.apiBase || 'local DSH ' + resolved.apiPrefix
    registerRoutes(ctx, registrations,
      '[dsh-web-legacy] parity UI for DSH ' + artifact.version + ' at ' + resolved.route + '/' +
      ' (artifacts ' + artifact.dir + '; api ' + apiRoute + '/ -> ' + upstream + ')')
    return
  }

  const versions = artifact.versions.length > 0 ? artifact.versions.join(', ') : 'none'
  log(ctx, 'warn',
    '[dsh-web-legacy] no Safari 14 parity build for DSH ' + (artifact.version || '(unknown version)') +
    ' under ' + resolved.legacyDir + ' (available: ' + versions + '); falling back to the minimal legacy UI')
  const indexPath = join(resolved.distDir, 'index.html')
  let hasMinimal = false
  try { hasMinimal = existsSync(indexPath) && statSync(indexPath).isFile() } catch (error) { hasMinimal = false }
  if (!hasMinimal) {
    log(ctx, 'warn',
      '[dsh-web-legacy] dist/index.html not found at ' + indexPath +
      '; /legacy routes were not registered. Build the frontend offline first: cd web-legacy && npm ci && npm run build')
    return
  }

  const staticHandler = createStaticHandler({ distDir: resolved.distDir, route: resolved.route })
  const apiHandler = createApiProxy({
    config: resolved,
    webServer: webServer,
    route: resolved.apiRoute,
    logger: ctx.logger,
  })
  const upgradeHandler = createUpgradeProxy({
    config: resolved,
    webServer: webServer,
    route: resolved.apiRoute,
    muxPath: resolved.muxPath,
    logger: ctx.logger,
  })
  const registrations = [
    { route: { kind: 'prefix', path: resolved.route, handler: staticHandler, auth: 'anonymous' } },
    { route: { kind: 'prefix', path: resolved.apiRoute, handler: apiHandler, auth: 'required' } },
    { upgrade: true, route: { path: resolved.apiRoute + resolved.muxPath, handler: upgradeHandler, auth: 'required' } },
  ]
  const upstream = resolved.apiBase || 'local DSH ' + resolved.apiPrefix
  registerRoutes(ctx, registrations,
    '[dsh-web-legacy] serving minimal legacy UI ' + indexPath + ' at ' + resolved.route + '/' +
    '; forwarding ' + resolved.apiRoute + '/ and ' + resolved.apiRoute + resolved.muxPath + ' -> ' + upstream)
}
