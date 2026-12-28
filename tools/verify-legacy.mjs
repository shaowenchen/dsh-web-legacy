#!/usr/bin/env node
// Offline validation of a built legacy/<dsh-version> artifact directory.
//
// Usage:
//   node tools/verify-legacy.mjs [--legacy-dir <dir>] [--version <dsh-version>]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as acorn from 'acorn'

const here = dirname(fileURLToPath(import.meta.url))
const packageRoot = resolve(here, '..')

function parseArgs(argv) {
  const args = { legacyDir: join(packageRoot, 'legacy'), version: process.env.DSH_VERSION || '' }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--legacy-dir') args.legacyDir = argv[++i]
    else if (argv[i] === '--version') args.version = argv[++i]
    else if (argv[i] === '--help' || argv[i] === '-h') {
      console.log('usage: node tools/verify-legacy.mjs [--legacy-dir <dir>] [--version <dsh-version>]')
      process.exit(0)
    } else throw new Error('unknown argument: ' + argv[i])
  }
  return args
}

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  const legacyDir = resolve(args.legacyDir)
  let version = args.version
  if (!version) {
    const versions = existsSync(legacyDir)
      ? readdirSync(legacyDir).filter(name => existsSync(join(legacyDir, name, 'manifest.json')))
      : []
    if (versions.length !== 1) throw new Error('pass --version (found versions: ' + (versions.join(', ') || 'none') + ')')
    version = versions[0]
  }
  const versionDir = join(legacyDir, version)
  const failures = []
  const fail = (message) => failures.push(message)
  const manifestPath = join(versionDir, 'manifest.json')
  if (!existsSync(manifestPath)) {
    console.error('verify-legacy: missing ' + manifestPath)
    process.exit(1)
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  if (manifest.dshVersion !== version) fail('manifest dshVersion ' + manifest.dshVersion + ' != ' + version)
  if (manifest.target !== 'ios14-safari14') fail('unexpected target ' + JSON.stringify(manifest.target))

  const shellDir = join(versionDir, manifest.shell && manifest.shell.dir ? manifest.shell.dir : 'shell')
  for (const file of manifest.shell && Array.isArray(manifest.shell.files) ? manifest.shell.files : []) {
    if (!existsSync(join(shellDir, file))) fail('manifest shell file missing: ' + file)
  }
  const polyfills = join(shellDir, manifest.shell && manifest.shell.polyfills ? manifest.shell.polyfills : 'assets/legacy-polyfills.js')
  if (!existsSync(polyfills)) fail('missing polyfills file: ' + polyfills)

  for (const [name, info] of Object.entries(manifest.plugins || {})) {
    const entry = join(versionDir, 'plugins', name, info.entryArtifact || 'client.js')
    if (!existsSync(entry)) fail('plugin entry missing: ' + name + '/' + (info.entryArtifact || 'client.js'))
    for (const chunk of info.chunks || []) {
      if (!existsSync(join(versionDir, 'plugins', name, chunk))) fail('plugin chunk missing: ' + name + '/' + chunk)
    }
  }

  const jsFiles = walk(versionDir).filter(file => file.endsWith('.js'))
  let parsed = 0
  for (const file of jsFiles) {
    const text = readFileSync(file, 'utf8')
    try {
      // ES2020 covers Safari 14 syntax (optional chaining, nullish, dynamic import,
      // import.meta); anything newer left in a bundle is a real compatibility bug.
      acorn.parse(text, { ecmaVersion: 2020, sourceType: 'module', allowHashBang: true })
      parsed++
    } catch (error) {
      fail('syntax beyond ES2020 in ' + file.slice(versionDir.length + 1) + ': ' + error.message)
    }
    // Safari 14 lacks lookbehind assertions (arrived in Safari 16.4); they
    // must have been rewritten into __dshLegacyRegex by the builder.
    try {
      for (const token of acorn.tokenizer(text, {
        ecmaVersion: 'latest',
        sourceType: 'module',
        allowHashBang: true,
        allowAwaitOutsideFunction: true,
      })) {
        if (!token.type || token.type.label !== 'regexp') continue
        const raw = text.slice(token.start, token.end)
        if (/\(\?<[=!]/.test(raw)) {
          fail('lookbehind regex literal in ' + file.slice(versionDir.length + 1) + ': ' + raw.slice(0, 120))
          break
        }
      }
    } catch (error) {
      // parse already failed above; avoid a duplicate diagnostic
    }
  }

  const stats = manifest.stats || {}
  if (failures.length > 0) {
    console.error('verify-legacy: FAILED (' + failures.length + ' issue(s))')
    for (const failure of failures.slice(0, 30)) console.error(' - ' + failure)
    process.exit(1)
  }
  console.log(
    'verify-legacy: OK — DSH ' + version + ' build ' + manifest.buildId +
    ', ' + Object.keys(manifest.plugins || {}).length + ' plugin package(s), ' +
    parsed + ' JS file(s), polyfills ' + (statSync(polyfills).size / 1024).toFixed(1) + ' KB' +
    (stats.pluginFiles !== undefined ? ', transformed ' + stats.pluginFiles + ' bundle file(s)' : ''))
}

try {
  main()
} catch (error) {
  console.error('verify-legacy: failed:', error && error.message ? error.message : error)
  process.exit(1)
}
