#!/usr/bin/env node
// Offline per-DSH-version Safari 14 asset builder.
//
// Reads the installed official DSH web shell and every installed client plugin
// bundle (dsh.client packages), downlevels JS/CSS for Safari 14, and writes a
// self-contained artifact directory keyed by the exact DSH version:
//
//   <out>/<dsh-version>/
//     manifest.json
//     shell/...                 transformed dsh-web-frontend/dist (assets + site files)
//     plugins/<pkg>/client.js   transformed client entry (always named client.js)
//     plugins/<pkg>/client.*.js transformed lazy chunks
//
// The dsh-web-legacy Host plugin serves this directory under /legacy/ and
// selects the directory matching the running DSH version. No Vite/npm runs at
// request time or plugin startup.
//
// Usage:
//   node tools/build-legacy.mjs [--dsh-install <path>] [--profile-dir <path>]
//                               [--out <dir>] [--skip-profile] [--no-sync] [--watch]
//                               [--release] [--message <msg>] [--no-push] [--quiet]
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'
import { transformCssText, transformJsSource } from './transform.mjs'
import { syncReleaseMetadata } from './sync-release.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const packageRoot = resolve(here, '..')

function parseArgs(argv) {
  const args = {
    dshInstall: process.env.DSH_INSTALL_DIR || '',
    profileDir: process.env.DSH_PROFILE_DIR || '',
    out: packageRoot,
    skipProfile: false,
    noSync: false,
    watch: false,
    release: false,
    noPush: false,
    message: '',
    quiet: false,
  }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--dsh-install') args.dshInstall = argv[++i] || ''
    else if (arg === '--profile-dir') args.profileDir = argv[++i] || ''
    else if (arg === '--out') args.out = argv[++i] || ''
    else if (arg === '--skip-profile') args.skipProfile = true
    else if (arg === '--no-sync') args.noSync = true
    else if (arg === '--watch') args.watch = true
    else if (arg === '--release') args.release = true
    else if (arg === '--no-push') args.noPush = true
    else if (arg === '--message') args.message = argv[++i] || ''
    else if (arg === '--quiet') args.quiet = true
    else if (arg === '--help' || arg === '-h') {
      console.log('usage: node tools/build-legacy.mjs [--dsh-install <path>] [--profile-dir <path>] [--out <dir>] [--skip-profile] [--no-sync] [--watch] [--release] [--message <msg>] [--no-push] [--quiet]')
      process.exit(0)
    } else {
      throw new Error('unknown argument: ' + arg)
    }
  }
  return args
}

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'))
}

function runtimeVersionOf(dshInstall) {
  const appBoot = join(dshInstall, 'node_modules', '@deepseek-ai', 'dsh-app-boot', 'package.json')
  if (existsSync(appBoot)) {
    const version = readJson(appBoot).version
    if (typeof version === 'string' && version) return version
  }
  const own = join(dshInstall, 'package.json')
  if (existsSync(own)) {
    const version = readJson(own).version
    if (typeof version === 'string' && version) return version
  }
  throw new Error('cannot determine DSH runtime version from ' + dshInstall)
}

function clientExportOf(manifest) {
  const exportsField = manifest && manifest.exports
  if (!exportsField || typeof exportsField !== 'object') return undefined
  const client = exportsField['./client']
  if (typeof client === 'string') return client
  if (client && typeof client === 'object' && typeof client.default === 'string') return client.default
  return undefined
}

// The installed profile copy may lag behind this checkout after switching to
// GitHub-based installs. Always build this plugin's own browser bundle from the
// local package so its settings UI matches the source being released.
function localPackage() {
  const manifestPath = join(packageRoot, 'package.json')
  if (!existsSync(manifestPath)) return null
  let manifest
  try { manifest = readJson(manifestPath) } catch (error) { return null }
  if (!manifest.dsh || !manifest.dsh.client) return null
  const rel = clientExportOf(manifest)
  if (!rel) return null
  return {
    name: manifest.name,
    version: manifest.version || '0.0.0',
    dir: packageRoot,
    manifestPath,
    clientRel: rel,
    source: 'local',
  }
}

// Scan one node_modules directory (top-level packages + one scope level).
function scanNodeModules(nodeModulesDir, label, found, log) {
  if (!existsSync(nodeModulesDir)) return
  let entries
  try { entries = readdirSync(nodeModulesDir) } catch (error) { return }
  const candidates = []
  for (const entry of entries) {
    if (entry.startsWith('.')) continue
    const dir = join(nodeModulesDir, entry)
    let stat
    try { stat = statSync(dir) } catch (error) { continue }
    if (!stat.isDirectory()) continue
    if (entry.startsWith('@')) {
      let scoped
      try { scoped = readdirSync(dir) } catch (error) { continue }
      for (const child of scoped) candidates.push(join(dir, child))
    } else {
      candidates.push(dir)
    }
  }
  for (const dir of candidates) {
    const manifestPath = join(dir, 'package.json')
    if (!existsSync(manifestPath)) continue
    let manifest
    try { manifest = readJson(manifestPath) } catch (error) { continue }
    if (!manifest.dsh || !manifest.dsh.client) continue
    const rel = clientExportOf(manifest)
    if (!rel) {
      log('skip ' + manifest.name + ' (' + label + '): declares dsh.client but exports no "./client"')
      continue
    }
    if (found.has(manifest.name)) {
      const previous = found.get(manifest.name)
      if (previous.version !== manifest.version) {
        log('note: ' + manifest.name + ' found in both ' + previous.source + ' (' + previous.version + ') and ' + label + ' (' + manifest.version + '); keeping the first')
      }
      continue
    }
    found.set(manifest.name, {
      name: manifest.name,
      version: manifest.version || '0.0.0',
      dir,
      manifestPath,
      clientRel: rel,
      source: label,
    })
  }
}

function walkFiles(directory) {
  const out = []
  if (!existsSync(directory)) return out
  for (const name of readdirSync(directory)) {
    const full = join(directory, name)
    if (statSync(full).isDirectory()) out.push(...walkFiles(full))
    else out.push(full)
  }
  return out
}

function ensureDir(dir) {
  mkdirSync(dir, { recursive: true })
}

async function buildPolyfills(outFile) {
  ensureDir(dirname(outFile))
  await esbuild.build({
    entryPoints: [join(here, 'polyfills.js')],
    bundle: true,
    format: 'iife',
    target: 'es2019',
    minify: true,
    legalComments: 'none',
    charset: 'utf8',
    outfile: outFile,
    logLevel: 'silent',
  })
}

function resolveBuildContext(args) {
  if (!args.dshInstall) {
    throw new Error('missing --dsh-install <path> (or DSH_INSTALL_DIR); point it at the installed @deepseek-ai/dsh package')
  }
  const dshInstall = resolve(args.dshInstall)
  if (!existsSync(join(dshInstall, 'package.json'))) {
    throw new Error('DSH install not found: ' + dshInstall)
  }
  const shellDist = join(dshInstall, 'node_modules', '@deepseek-ai', 'dsh-web-frontend', 'dist')
  if (!existsSync(join(shellDist, 'index.html'))) {
    throw new Error('frontend shell dist not found: ' + join(shellDist, 'index.html'))
  }
  return {
    dshInstall,
    shellDist,
    profileDir: args.profileDir ? resolve(args.profileDir) : '',
  }
}

async function buildOnce(args) {
  const log = args.quiet ? () => {} : (message) => console.log('[legacy-build] ' + message)
  const context = resolveBuildContext(args)
  const dshInstall = context.dshInstall
  const shellDist = context.shellDist
  const dshVersion = runtimeVersionOf(dshInstall)
  const packages = new Map()
  scanNodeModules(join(dshInstall, 'node_modules'), 'dsh-install', packages, log)
  if (!args.skipProfile && context.profileDir) {
    scanNodeModules(join(context.profileDir, 'node_modules'), 'profile', packages, log)
  }
  const ownPackage = localPackage()
  if (ownPackage) packages.set(ownPackage.name, ownPackage)

  const outRoot = resolve(args.out)
  const versionDir = join(outRoot, dshVersion)
  const shellOut = join(versionDir, 'shell')
  const pluginsOut = join(versionDir, 'plugins')
  const manifestPath = join(versionDir, 'manifest.json')
  let previousManifest = null
  try { previousManifest = readJson(manifestPath) } catch (error) { previousManifest = null }
  rmSync(shellOut, { recursive: true, force: true })
  rmSync(pluginsOut, { recursive: true, force: true })
  rmSync(manifestPath, { force: true })
  ensureDir(shellOut)
  ensureDir(pluginsOut)

  const startedAt = Date.now()
  const stats = {
    shellFiles: 0, shellTransformed: 0,
    pluginPackages: 0, pluginFiles: 0, pluginTransformed: 0,
    sourceBytes: 0, outputBytes: 0,
  }
  const hash = createHash('sha256')
  hash.update('dsh-web-legacy:' + dshVersion)

  // 1. Shell dist: copy, then transform every JS/CSS file in place in the copy.
  const shellSourceFiles = walkFiles(shellDist)
  for (const file of shellSourceFiles) {
    const rel = relative(shellDist, file)
    const target = join(shellOut, rel)
    ensureDir(dirname(target))
    if (file.endsWith('.js')) {
      const source = readFileSync(file, 'utf8')
      const output = await transformJsSource(source, esbuild)
      writeFileSync(target, output)
      hash.update(rel + ':' + output.length + ';')
      stats.shellTransformed++
      stats.sourceBytes += Buffer.byteLength(source)
      stats.outputBytes += Buffer.byteLength(output)
    } else if (file.endsWith('.css')) {
      const source = readFileSync(file, 'utf8')
      const output = transformCssText(source)
      writeFileSync(target, output)
      hash.update(rel + ':' + output.length + ';')
      stats.shellTransformed++
      stats.sourceBytes += Buffer.byteLength(source)
      stats.outputBytes += Buffer.byteLength(output)
    } else {
      cpSync(file, target)
    }
    stats.shellFiles++
  }
  const polyfillPath = join(shellOut, 'assets', 'legacy-polyfills.js')
  await buildPolyfills(polyfillPath)
  const polyfillBytes = statSync(polyfillPath).size
  hash.update('polyfills:' + polyfillBytes + ';')
  log('shell transformed: ' + stats.shellTransformed + ' file(s), polyfills ' + (polyfillBytes / 1024).toFixed(1) + ' KB')

  // 2. Client plugin bundles from the install and profile.
  const pluginManifest = {}
  for (const pkg of [...packages.values()].sort((a, b) => a.name.localeCompare(b.name))) {
    const libDir = dirname(join(pkg.dir, pkg.clientRel))
    if (!existsSync(libDir)) {
      log('skip ' + pkg.name + ': lib directory missing')
      continue
    }
    const entry = join(pkg.dir, pkg.clientRel)
    if (!existsSync(entry)) {
      log('skip ' + pkg.name + ': client entry missing at ' + pkg.clientRel)
      continue
    }
    let files
    try {
      files = readdirSync(libDir).filter(name =>
        /^client(?:\.[^/]+)?\.js$/.test(name)
        && !name.endsWith('.map')
        && !name.endsWith('.node.js'))
    } catch (error) {
      files = []
    }
    // Ensure the entry file is included even if it uses an unexpected name.
    const entryName = entry.slice(libDir.length + 1)
    if (!files.includes(entryName)) files.push(entryName)
    files.sort()
    const pluginDir = join(pluginsOut, pkg.name)
    ensureDir(pluginDir)
    const transformedNames = []
    let entryWritten = false
    for (const fileName of files) {
      const filePath = join(libDir, fileName)
      if (!existsSync(filePath)) continue
      const source = readFileSync(filePath, 'utf8')
      const output = await transformJsSource(source, esbuild, { wrapIife: true })
      if (filePath === entry) {
        writeFileSync(join(pluginDir, 'client.js'), output)
        entryWritten = true
      }
      // Keep the source basename too unless it collides with the canonical entry.
      if (fileName !== 'client.js') writeFileSync(join(pluginDir, fileName), output)
      else if (!entryWritten) writeFileSync(join(pluginDir, fileName), output)
      transformedNames.push(filePath === entry ? 'client.js' : fileName)
      hash.update(pkg.name + '/' + fileName + ':' + output.length + ';')
      stats.pluginFiles++
      stats.pluginTransformed++
      stats.sourceBytes += Buffer.byteLength(source)
      stats.outputBytes += Buffer.byteLength(output)
    }
    if (!entryWritten) {
      log('skip ' + pkg.name + ': could not write client entry')
      continue
    }
    pluginManifest[pkg.name] = {
      version: pkg.version,
      source: pkg.source,
      entrySource: entryName,
      entryArtifact: 'client.js',
      chunks: [...new Set(transformedNames)].filter(name => name !== 'client.js'),
    }
    stats.pluginPackages++
  }
  log('client plugins: ' + stats.pluginPackages + ' package(s), ' + stats.pluginTransformed + ' file(s)')

  const buildId = hash.digest('hex').slice(0, 16)
  const manifestBase = {
    schemaVersion: 1,
    dshVersion,
    buildId,
    target: 'ios14-safari14',
    shell: {
      dir: 'shell',
      polyfills: 'assets/legacy-polyfills.js',
      files: shellSourceFiles.map(file => relative(shellDist, file)).sort(),
    },
    plugins: pluginManifest,
    stats,
  }
  let generatedAt = new Date().toISOString()
  if (previousManifest && previousManifest.generatedAt) {
    const previousBase = { ...previousManifest }
    delete previousBase.generatedAt
    if (JSON.stringify(previousBase) === JSON.stringify(manifestBase)) generatedAt = previousManifest.generatedAt
  }
  const manifest = {
    schemaVersion: manifestBase.schemaVersion,
    dshVersion: manifestBase.dshVersion,
    buildId: manifestBase.buildId,
    target: manifestBase.target,
    generatedAt,
    shell: manifestBase.shell,
    plugins: manifestBase.plugins,
    stats: manifestBase.stats,
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  log('built DSH ' + dshVersion + ' -> ' + versionDir + ' (build ' + buildId + ', ' + ((Date.now() - startedAt) / 1000).toFixed(1) + 's)')
  log('stats: ' + JSON.stringify(stats))
  if (!args.noSync && resolve(outRoot) === resolve(packageRoot)) {
    syncReleaseMetadata({ outRoot, packageRoot, currentVersion: dshVersion, log })
  }
  if (args.release) publishBuilt(args, context)
}

function listWatchFiles(args, context) {
  const files = new Set()
  const addFile = (file) => {
    try {
      if (statSync(file).isFile()) files.add(file)
    } catch (error) { /* file may not exist */ }
  }
  for (const file of [
    join(packageRoot, 'client.js'),
    join(packageRoot, 'lib', 'debug-overlay.js'),
    join(packageRoot, 'lib', 'viewport.js'),
    join(packageRoot, 'web-legacy', 'index.html'),
    join(packageRoot, 'web-legacy', 'package.json'),
    join(packageRoot, 'web-legacy', 'vite.config.js'),
    join(here, 'transform.mjs'),
    join(here, 'polyfills.js'),
    join(here, 'sync-release.mjs'),
    join(context.dshInstall, 'package.json'),
    join(context.dshInstall, 'node_modules', '@deepseek-ai', 'dsh-app-boot', 'package.json'),
  ]) {
    addFile(file)
  }
  for (const dir of [
    join(packageRoot, 'lib'),
    join(packageRoot, 'assets'),
    join(packageRoot, 'locale'),
    join(packageRoot, 'web-legacy', 'src'),
    join(packageRoot, 'web-legacy', 'scripts'),
  ]) {
    for (const file of walkFiles(dir)) addFile(file)
  }
  for (const file of walkFiles(context.shellDist)) addFile(file)

  const packages = new Map()
  scanNodeModules(join(context.dshInstall, 'node_modules'), 'dsh-install', packages, () => {})
  if (!args.skipProfile && context.profileDir) {
    scanNodeModules(join(context.profileDir, 'node_modules'), 'profile', packages, () => {})
  }
  for (const pkg of packages.values()) {
    const libDir = dirname(join(pkg.dir, pkg.clientRel))
    let names = []
    try { names = readdirSync(libDir) } catch (error) { continue }
    for (const name of names) {
      if (/^client(?:\.[^/]+)?\.js$/.test(name) && !name.endsWith('.map') && !name.endsWith('.node.js')) {
        addFile(join(libDir, name))
      }
    }
  }
  return [...files].sort()
}

function watchState(args, context) {
  const state = new Map()
  for (const file of listWatchFiles(args, context)) {
    try {
      const stat = statSync(file)
      state.set(file, stat.mtimeMs + ':' + stat.size)
    } catch (error) { /* file disappeared between scan and stat */ }
  }
  return state
}

function changedWatchFiles(previous, next) {
  const changed = []
  for (const [file, value] of next) if (previous.get(file) !== value) changed.push(file)
  for (const file of previous.keys()) if (!next.has(file)) changed.push(file)
  return changed
}

function needsFallbackBuild(changed) {
  const root = join(packageRoot, 'web-legacy') + sep
  const dist = join(packageRoot, 'web-legacy', 'dist') + sep
  const modules = join(packageRoot, 'web-legacy', 'node_modules') + sep
  return changed.some((file) => {
    const normalized = resolve(file)
    return normalized.startsWith(root) && !normalized.startsWith(dist) && !normalized.startsWith(modules)
  })
}

function runFallbackBuild() {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
  for (const script of ['build', 'verify']) {
    const result = spawnSync(npm, ['--prefix', 'web-legacy', 'run', script], {
      cwd: packageRoot,
      stdio: 'inherit',
      env: { ...process.env },
    })
    if (result.error) throw result.error
    if (result.status !== 0) throw new Error('web-legacy ' + script + ' exited with ' + result.status)
  }
}

function publishBuilt(args, context) {
  if (!args.quiet) console.log('[legacy-build] publishing built artifact...')
  const releaseArgs = [join(here, 'release.mjs'), '--dsh-install', context.dshInstall, '--skip-build']
  if (args.message) releaseArgs.push('--message', args.message)
  if (args.noPush) releaseArgs.push('--no-push')
  const result = spawnSync(process.execPath, releaseArgs, {
    cwd: packageRoot,
    stdio: 'inherit',
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error('release helper exited with ' + result.status)
}

async function watch(args) {
  const context = resolveBuildContext(args)
  let state = watchState(args, context)
  let busy = false
  const rebuild = async (reason, changed = []) => {
    if (reason) console.log('[legacy-build] ' + reason)
    try {
      if (needsFallbackBuild(changed)) {
        console.log('[legacy-build] rebuilding fallback UI...')
        runFallbackBuild()
      }
      await buildOnce(args)
    } catch (error) {
      console.error('[legacy-build] watch build failed:', error && error.stack ? error.stack : error)
    }
    state = watchState(args, context)
  }
  await rebuild('')
  console.log('[legacy-build] watching for changes (Ctrl+C to stop)...')
  const timer = setInterval(async () => {
    if (busy) return
    const next = watchState(args, context)
    const changed = changedWatchFiles(state, next)
    if (changed.length === 0) return
    state = next
    busy = true
    try {
      await rebuild('change detected; rebuilding...', changed)
    } finally {
      busy = false
    }
  }, 1000)
  const stop = () => {
    clearInterval(timer)
    process.exit(0)
  }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.watch) {
    await watch(args)
    return
  }
  await buildOnce(args)
}

main().catch((error) => {
  console.error('[legacy-build] failed:', error && error.stack ? error.stack : error)
  process.exit(1)
})
