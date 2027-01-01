import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { itemHtml, liveAttemptHtml } from '../web-legacy/src/render.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (relative) => readFileSync(join(root, relative), 'utf8')

function isChineseWord(label) {
  return /^[\u4e00-\u9fff]{2,4}$/.test(label)
}

function isEnglishWord(label) {
  return /^[A-Za-z]+$/.test(label)
}

function visibleButtonLabels(source) {
  return [...source.matchAll(/>([^<>\n]+)<\/button>/g)].map((match) => match[1])
}

test('owned clickable buttons use a single word with full tooltip text', () => {
  const html = read('assets/login.html')
  const loginButton = html.match(/<button id="submit"[^>]*>([^<]+)<\/button>/)
  assert.ok(loginButton, 'login submit button missing')
  assert.ok(isChineseWord(loginButton[1]))
  assert.ok(loginButton[0].includes('title="使用 token 或登录链接登录"'))
  assert.ok(html.includes("button.textContent = '登录中'"))
  assert.ok(html.includes("button.title = '正在登录 DSH'"))
  assert.ok(html.includes("button.title = '使用 token 或登录链接登录'"))

  const main = read('web-legacy/src/main.js')
  const labels = visibleButtonLabels(main)
  assert.ok(labels.includes('登录'))
  assert.ok(labels.includes('停止'))
  assert.ok(labels.includes('新建'))
  assert.ok(labels.includes('刷新'))
  assert.ok(labels.includes('关闭'))
  assert.ok(labels.includes('发送'))
  assert.ok(labels.includes('拒绝'))
  assert.ok(labels.includes('允许'))
  for (const label of labels) {
    if (!/[A-Za-z\u4e00-\u9fff]/.test(label)) continue
    assert.ok(isChineseWord(label) || isEnglishWord(label), `button label is not one word: ${label}`)
  }

  assert.ok(main.includes('title="打开会话列表" aria-label="会话列表"'))
  assert.ok(main.includes('title="停止当前运行"'))
  assert.ok(main.includes('title="开始新会话"'))
  assert.ok(main.includes('title="刷新会话列表"'))
  assert.ok(main.includes('title="关闭错误提示"'))
  assert.ok(main.includes('title="发送消息"'))
  assert.ok(main.includes("state.loginBusy ? '登录中' : '登录'"))
  assert.ok(main.includes("ui.loginBtn.title = state.loginBusy ? '正在登录 DSH' : '使用 token 或登录链接登录'"))
  assert.ok(main.includes('title="打开会话：'))
  assert.ok(main.includes('title="拒绝此次工具调用">拒绝</button>'))
  assert.ok(main.includes('title="允许一次该工具调用">允许</button>'))
})

test('disclosure summaries use short labels while tooltips keep full context', () => {
  const reasoning = itemHtml({ kind: 'assistant', text: 'answer', reasoning: 'thinking' })
  assert.ok(reasoning.includes('<summary title="展开或收起思考过程">思考</summary>'))
  assert.ok(!reasoning.includes('>思考过程</summary>'))

  const toolCall = itemHtml({ kind: 'tool-call', name: 'bash', args: '{}' })
  assert.ok(toolCall.includes('<summary title="展开或收起工具调用">'))
  assert.ok(toolCall.includes('<span class="tool-label">调用</span>'))

  const toolResult = itemHtml({ kind: 'tool-result', name: 'bash', text: 'ok' })
  assert.ok(toolResult.includes('<summary title="展开或收起工具结果">'))
  assert.ok(toolResult.includes('<span class="tool-label">结果</span>'))

  const failedResult = itemHtml({ kind: 'tool-result', name: 'bash', text: 'boom', isError: true })
  assert.ok(failedResult.includes('<summary title="展开或收起失败的工具调用">'))
  assert.ok(failedResult.includes('<span class="tool-label">失败</span>'))

  const live = liveAttemptHtml({ reasoning: 'thinking' })
  assert.ok(live.includes('<summary title="展开或收起思考过程">思考</summary>'))
})

test('debug overlay and settings switch keep short labels with tooltip or aria-label', () => {
  const overlay = read('lib/debug-overlay.js')
  assert.ok(overlay.includes('title="Legacy Debug"><span class="title">Debug</span>'))
  assert.ok(overlay.includes('title="Copy debug report">Copy</button>'))
  assert.ok(overlay.includes('title="Clear recorded errors">Clear</button>'))
  assert.match(overlay, /<button class="icon pin"[^>]*title="Pin open"[^>]*aria-label="Pin open"/)
  assert.match(overlay, /<button class="icon"[^>]*title="Collapse"[^>]*aria-label="Collapse"/)
  assert.ok(overlay.includes("toggle.setAttribute('title', errorLabel)"))
  assert.ok(overlay.includes("toggle.setAttribute('title', 'Legacy debug')"))

  const client = read('client.js')
  assert.ok(client.includes("'config.toggleOn': 'Show debug overlay: enabled. Click to disable.'"))
  assert.ok(client.includes("'config.toggleOff': 'Show debug overlay: disabled. Click to enable.'"))
  assert.ok(client.includes("'config.toggleOn': '显示调试悬浮框：已开启，点击关闭'"))
  assert.ok(client.includes("'config.toggleOff': '显示调试悬浮框：已关闭，点击开启'"))
  assert.ok(client.includes("const toggleTitleKey = disabled"))
  assert.ok(client.includes("title: tt(toggleTitleKey),"))
})
