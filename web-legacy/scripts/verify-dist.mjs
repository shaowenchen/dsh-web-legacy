// Offline dist check for the Safari 14 / iOS 14 legacy build.
// Run from web-legacy/:  node scripts/verify-dist.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const dist = resolve(here, '..', 'dist')
const failures = []

function fail(message) {
  failures.push(message)
}

if (!existsSync(dist) || !statSync(dist).isDirectory()) {
  console.error(`verify-dist: missing dist directory at ${dist}`)
  process.exit(1)
}

const indexPath = join(dist, 'index.html')
if (!existsSync(indexPath) || !statSync(indexPath).isFile()) {
  console.error(`verify-dist: missing ${indexPath}`)
  process.exit(1)
}

const indexHtml = readFileSync(indexPath, 'utf8')
const refs = []
const refPattern = /(?:src|href)="([^"]+)"/g
let match
while ((match = refPattern.exec(indexHtml)) !== null) {
  const ref = match[1]
  if (/^(?:https?:|data:|\/\/|#)/.test(ref)) continue
  refs.push(ref)
}

for (const ref of refs) {
  const relative = ref.replace(/^\.\//, '').replace(/\?.*$/, '')
  const full = join(dist, relative)
  if (!existsSync(full)) fail(`index.html references missing file: ${ref}`)
}

if (!/<script[^>]+type="module"/.test(indexHtml)) fail('index.html has no module script entry')
if (!/assets\/index-[A-Za-z0-9_-]+\.js/.test(indexHtml)) fail('index.html has no hashed JS entry in assets/')

function walk(directory) {
  const out = []
  for (const name of readdirSync(directory)) {
    const full = join(directory, name)
    if (statSync(full).isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

const forbidden = [
  ['logical assignment operator (??=)', /\?\?=/],
  ['logical assignment operator (||=)', /\|\|=/],
  ['logical assignment operator (&&=)', /&&=/],
  ['class static block', /\bstatic\s*\{/],
  ['Object.hasOwn', /Object\.hasOwn\b/],
  ['Array.prototype.at', /\.at\s*\(/],
  ['structuredClone', /\bstructuredClone\b/],
  ['Promise.withResolvers', /Promise\.withResolvers\b/],
  ['Array.fromAsync', /Array\.fromAsync\b/],
]

let jsCount = 0
let assetBytes = 0
for (const file of walk(dist)) {
  if (file.endsWith('.map')) fail(`sourcemap leaked into dist: ${file}`)
  if (!/\.(?:js|mjs|css)$/.test(file)) continue
  const text = readFileSync(file, 'utf8')
  for (const [label, pattern] of forbidden) {
    if (pattern.test(text)) fail(`${label} found in ${file.replace(dist + '/', '')}`)
  }
  if (file.endsWith('.js')) jsCount += 1
  assetBytes += Buffer.byteLength(text)
}

if (jsCount === 0) fail('dist has no JS asset')

if (failures.length > 0) {
  console.error('verify-dist: FAILED')
  for (const failure of failures) console.error(' - ' + failure)
  process.exit(1)
}

console.log(`verify-dist: OK (${refs.length} index references, ${jsCount} JS file(s), ${assetBytes} text asset bytes)`)
