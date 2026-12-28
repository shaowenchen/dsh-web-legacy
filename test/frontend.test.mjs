import test from 'node:test'
import assert from 'node:assert/strict'
import { buildItems, itemHtml, renderMarkdown, liveAttemptHtml, escapeHtml } from '../web-legacy/src/render.js'
import { rpc, isAuthError, uuid } from '../web-legacy/src/api.js'

test('legacy view model hides injected context, dedupes echoes and escapes all content', () => {
  const events = [
    {
      seq: 1,
      type: 'user/message',
      data: {
        source: { kind: 'user', rpcId: 'rpc-1' },
        content: [{ type: 'text', text: 'hi <script>alert(1)</script>' }],
      },
    },
    {
      seq: 2,
      type: 'user/message',
      data: {
        source: { kind: 'system-prompt' },
        content: [{ type: 'text', text: 'hidden injected context' }],
      },
    },
    {
      seq: 3,
      type: 'assistant/message',
      data: {
        message: {
          content: [
            { type: 'reasoning', text: 'thinking <b>' },
            { type: 'text', text: 'hello <img src=x onerror=alert(1)>' },
          ],
        },
      },
    },
    { seq: 4, type: 'tool/call', data: { callId: 'c1', name: 'bash', arguments: '{"cmd":"ls"}' } },
    {
      seq: 5,
      type: 'tool/result',
      data: {
        message: {
          toolCallId: 'c1',
          isError: true,
          content: [{ type: 'text', text: 'boom <img>' }],
        },
      },
    },
    { seq: 6, type: 'turn/end', data: { reason: { kind: 'error', failure: { message: 'bad end' } } } },
  ]
  const items = buildItems(events, [
    { requestId: 'rpc-1', text: 'already durable' },
    { requestId: 'rpc-2', text: 'pending <b>\nnext line' },
  ])
  const users = items.filter((item) => item.kind === 'user')
  assert.equal(users.length, 2)
  assert.equal(users[0].text, 'hi <script>alert(1)</script>')
  assert.ok(users[1].pending)
  assert.ok(!items.some((item) => item.text === 'hidden injected context'))
  const assistant = items.find((item) => item.kind === 'assistant')
  assert.equal(assistant.text, 'hello <img src=x onerror=alert(1)>')
  assert.equal(assistant.reasoning, 'thinking <b>')
  assert.ok(items.some((item) => item.kind === 'tool-call' && item.name === 'bash'))
  assert.ok(items.some((item) => item.kind === 'tool-result' && item.isError && item.name === 'bash'))
  assert.ok(items.some((item) => item.kind === 'notice' && item.text.includes('bad end')))

  const html = items.map(itemHtml).join('')
  assert.ok(!html.includes('<script>alert(1)</script>'))
  assert.ok(!html.includes('<img src=x'))
  assert.ok(html.includes('&lt;script&gt;'))
  assert.ok(html.includes('&lt;img'))
  assert.ok(html.includes('<br>'))
})

test('legacy renderer keeps Markdown conservative and escapes code blocks', () => {
  const html = renderMarkdown('**bold** and `a<b`\n\n```js\nconst x = "<b>"\n```')
  assert.ok(html.includes('<strong>bold</strong>'))
  assert.ok(html.includes('<code>a&lt;b</code>'))
  assert.ok(html.includes('&lt;b&gt;'))
  assert.ok(!html.includes('const x = "<b>"'))
  const live = liveAttemptHtml({ text: 'x < y\nnext', reasoning: 'r < s' })
  assert.ok(live.includes('x &lt; y<br>next'))
  assert.ok(live.includes('r &lt; s'))
  assert.equal(escapeHtml('a"b\'c&d'), 'a&quot;b&#39;c&amp;d')
})

test('legacy rpc client handles success, rpc failures, malformed envelopes and auth HTTP errors', async () => {
  const originalFetch = globalThis.fetch
  try {
    globalThis.fetch = async (url, init) => {
      const body = JSON.parse(init.body)
      assert.equal(url, '/legacy-api/session/list')
      assert.equal(body.type, 'client-request')
      assert.equal(body.method, 'session/list')
      return new Response(JSON.stringify({
        type: 'server-response',
        rpcId: body.rpcId,
        result: { ok: true, value: { got: body.payload.args } },
      }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    const value = await rpc('session/list', { _request: {} })
    assert.deepEqual(value, { got: { _request: {} } })

    globalThis.fetch = async () => new Response(JSON.stringify({ type: 'server-response', rpcId: 'wrong' }), { status: 200 })
    await assert.rejects(() => rpc('session/list', {}), /unexpected response envelope/)

    globalThis.fetch = async (url, init) => {
      const body = JSON.parse(init.body)
      return new Response(JSON.stringify({
        type: 'server-response',
        rpcId: body.rpcId,
        result: { ok: false, error: { code: 'session/not-found', message: 'missing', details: {} } },
      }), { status: 200 })
    }
    await assert.rejects(() => rpc('session/follow', {}), (error) => error.isRpc && error.code === 'session/not-found')

    globalThis.fetch = async () => new Response('unauthorized', { status: 401 })
    await assert.rejects(() => rpc('session/list', {}), (error) => isAuthError(error) && error.status === 401)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('legacy uuid is RFC 4122 shaped without requiring crypto.randomUUID', () => {
  for (let i = 0; i < 20; i++) {
    const value = uuid()
    assert.match(value, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  }
})
