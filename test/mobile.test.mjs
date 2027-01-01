import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (relative) => readFileSync(join(root, relative), 'utf8')

test('fallback UI keeps a mobile drawer, safe areas and scrollable wide content', () => {
  const css = read('web-legacy/src/style.css')
  const main = read('web-legacy/src/main.js')

  assert.match(css, /@media \(max-width: 759px\)/)
  assert.match(css, /\.sidebar\.open\s*\{\s*transform: translateX\(0\);\s*\}/)
  assert.match(css, /\.input\s*\{[^}]*font-size: 16px;/s)
  assert.match(css, /\.login-card textarea\s*\{[^}]*font-size: 16px;/s)
  assert.match(css, /\.md-code\s*\{[^}]*overflow-x: auto;/s)
  assert.match(css, /\.tool-card pre\s*\{[^}]*white-space: pre;[^}]*overflow-x: auto;/s)
  assert.match(css, /@media \(max-width: 759px\)[\s\S]*min-height: 44px;\s*min-width: 44px;/)
  assert.match(css, /env\(safe-area-inset-top\)/)
  assert.match(css, /env\(safe-area-inset-bottom\)/)
  assert.match(css, /env\(safe-area-inset-left\)/)
  assert.match(css, /env\(safe-area-inset-right\)/)
  assert.match(css, /max-height: 45dvh;/)

  assert.ok(main.includes('aria-controls="sidebar" aria-expanded="false"'))
  assert.ok(main.includes("ui.menuBtn.setAttribute('aria-expanded', 'true')"))
  assert.ok(main.includes("ui.menuBtn.setAttribute('aria-expanded', 'false')"))
  assert.ok(main.includes("event.key === 'Escape' && state.sidebarOpen"))
})

test('login page and debug overlay use dynamic viewport and safe-area constraints', () => {
  const login = read('assets/login.html')
  const overlay = read('lib/debug-overlay.js')

  assert.ok(login.includes('viewport-fit=cover'))
  assert.ok(login.includes('min-height: 100dvh'))
  assert.ok(login.includes('font-size: 16px'))
  assert.ok(login.includes('min-height: 46px'))
  assert.match(login, /env\(safe-area-inset-(top|bottom|left|right)\)/)

  assert.ok(overlay.includes('max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right))'))
  assert.ok(overlay.includes('max-height:calc(100dvh - 120px - env(safe-area-inset-top) - env(safe-area-inset-bottom))'))
  assert.ok(overlay.includes('.list{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:auto;'))
  assert.ok(overlay.includes('.icon{width:40px;height:40px;border-radius:10px;font-size:16px;}'))
  assert.ok(overlay.includes('.btn{height:40px;padding:0 14px;font-size:12px;border-radius:9px;}'))
})

test('plugin settings form wraps and its switch keeps a 44px touch target', () => {
  const client = read('client.js')
  assert.ok(client.includes("root: { display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '560px', minWidth: 0"))
  assert.ok(client.includes("row: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', minWidth: 0 }"))
  assert.ok(client.includes("wordBreak: 'break-word'"))
  assert.ok(client.includes("minWidth: '44px',\n        minHeight: '44px'"))
})
