#!/usr/bin/env node
// Build the current DSH version's legacy directory, verify it, run the test
// suite, commit all changes, move the matching version tag and push.
//
// Usage:
//   node tools/release.mjs [--dsh-install <path>] [--profile-dir <path>]
//                          [--skip-profile] [--skip-build] [--skip-tests] [--message <msg>] [--no-push]
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const packageRoot = resolve(here, '..')

function usage() {
  console.log('usage: node tools/release.mjs [--dsh-install <path>] [--profile-dir <path>]')
  console.log('       [--skip-profile] [--skip-build] [--skip-tests] [--message <msg>] [--no-push]')
}

function parseArgs(argv) {
  const args = {
    dshInstall: process.env.DSH_INSTALL_DIR || '',
    profileDir: process.env.DSH_PROFILE_DIR || '',
    skipProfile: false,
    skipBuild: false,
    skipTests: false,
    noPush: false,
    message: '',
  }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--dsh-install') args.dshInstall = argv[++i] || ''
    else if (arg === '--profile-dir') args.profileDir = argv[++i] || ''
    else if (arg === '--skip-profile') args.skipProfile = true
    else if (arg === '--skip-build') args.skipBuild = true
    else if (arg === '--skip-tests') args.skipTests = true
    else if (arg === '--no-push') args.noPush = true
    else if (arg === '--message') args.message = argv[++i] || ''
    else if (arg === '--help' || arg === '-h') {
      usage()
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

function defaultDshInstall() {
  try {
    const npmRoot = execFileSync('npm', ['root', '-g'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    const candidate = join(npmRoot, '@deepseek-ai', 'dsh')
    if (existsSync(join(candidate, 'package.json'))) return candidate
  } catch (error) { /* try the required argument path */ }
  return ''
}

function runtimeVersionOf(dshInstall) {
  const dir = resolve(dshInstall)
  const appBoot = join(dir, 'node_modules', '@deepseek-ai', 'dsh-app-boot', 'package.json')
  if (existsSync(appBoot)) {
    const version = readJson(appBoot).version
    if (typeof version === 'string' && version) return version
  }
  const own = join(dir, 'package.json')
  if (existsSync(own)) {
    const version = readJson(own).version
    if (typeof version === 'string' && version) return version
  }
  throw new Error('cannot determine DSH runtime version from ' + dir)
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: packageRoot,
    stdio: 'inherit',
    env: { ...process.env, ...(options.env || {}) },
  })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(command + ' ' + args.join(' ') + ' exited with ' + result.status)
}

function git(args, options = {}) {
  const result = spawnSync('git', args, {
    cwd: packageRoot,
    encoding: 'utf8',
    stdio: options.inherit ? 'inherit' : 'pipe',
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  })
  if (result.error) throw result.error
  if (result.status !== 0) {
    const detail = options.inherit ? '' : String(result.stderr || result.stdout || '').trim()
    throw new Error('git ' + args.join(' ') + ' failed' + (detail ? ': ' + detail : ''))
  }
  return options.inherit ? '' : String(result.stdout || '').trim()
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  args.dshInstall = args.dshInstall || defaultDshInstall()
  if (!args.dshInstall) {
    throw new Error('missing --dsh-install <path> (or DSH_INSTALL_DIR); point it at the installed @deepseek-ai/dsh package')
  }
  const dshInstall = resolve(args.dshInstall)
  if (!existsSync(join(dshInstall, 'package.json'))) throw new Error('DSH install not found: ' + dshInstall)
  const version = runtimeVersionOf(dshInstall)

  if (!args.skipBuild) {
    const buildArgs = [join(here, 'build-legacy.mjs'), '--dsh-install', dshInstall]
    if (args.profileDir) buildArgs.push('--profile-dir', resolve(args.profileDir))
    if (args.skipProfile) buildArgs.push('--skip-profile')
    console.log('[release] building DSH ' + version)
    run(process.execPath, buildArgs)
  }

  const manifestPath = join(packageRoot, version, 'manifest.json')
  if (!existsSync(manifestPath)) throw new Error('missing built artifact: ' + manifestPath)
  const pkg = readJson(join(packageRoot, 'package.json'))
  if (pkg.version !== version) {
    throw new Error('package.json version ' + pkg.version + ' does not match built DSH version ' + version)
  }

  console.log('[release] verifying DSH ' + version)
  run(process.execPath, [join(here, 'verify-legacy.mjs'), '--version', version])

  if (!args.skipTests) {
    const tests = readdirSync(join(packageRoot, 'test'))
      .filter((name) => name.endsWith('.test.mjs'))
      .sort()
      .map((name) => join(packageRoot, 'test', name))
    console.log('[release] running ' + tests.length + ' test file(s)')
    run(process.execPath, ['--test', '--test-force-exit', ...tests])
  }

  if (git(['rev-parse', '--is-inside-work-tree']) !== 'true') throw new Error('not inside a git repository')
  git(['add', '-A'])
  const staged = spawnSync('git', ['diff', '--cached', '--quiet'], { cwd: packageRoot }).status
  if (staged === 1) {
    const message = args.message || 'chore: release ' + version
    console.log('[release] committing: ' + message)
    git(['commit', '-m', message], { inherit: true })
  } else if (staged === 0) {
    console.log('[release] no file changes to commit')
  } else {
    throw new Error('git diff --cached --quiet failed')
  }

  const branch = git(['rev-parse', '--abbrev-ref', 'HEAD'])
  if (!branch || branch === 'HEAD') throw new Error('cannot release from a detached HEAD')
  const head = git(['rev-parse', 'HEAD'])

  let tagTarget = ''
  try {
    tagTarget = git(['rev-parse', '-q', '--verify', 'refs/tags/' + version + '^{}'])
  } catch (error) { /* tag does not exist yet */ }
  if (tagTarget !== head) {
    console.log('[release] moving tag ' + version + ' -> ' + head.slice(0, 7))
    git(['tag', '-f', '-a', version, '-m', 'Web(Legacy) for DSH ' + version], { inherit: true })
  } else {
    console.log('[release] tag ' + version + ' already points to HEAD')
  }

  if (!args.noPush) {
    console.log('[release] pushing ' + branch)
    git(['push', 'origin', branch], { inherit: true })
    console.log('[release] pushing tag ' + version)
    git(['push', '--force', 'origin', 'refs/tags/' + version], { inherit: true })
  } else {
    console.log('[release] --no-push: skipped remote push')
  }
  console.log('[release] done: DSH ' + version + ', tag ' + version + ', commit ' + head.slice(0, 7))
}

try {
  main()
} catch (error) {
  console.error('[release] failed:', error && error.stack ? error.stack : error)
  process.exit(1)
}
