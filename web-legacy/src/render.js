// Pure view-model helpers: turn Session wire events into display items and
// render a conservative Markdown subset. Everything user- or model-supplied is
// escaped before it reaches innerHTML.

export function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text) {
  let out = escapeHtml(text)
  out = out.replace(/`([^`\n]+)`/g, '<code>$1</code>')
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\n/g, '<br>')
  return out
}

export function renderMarkdown(text) {
  const source = String(text == null ? '' : text)
  const parts = source.split('```')
  let html = ''
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      if (parts[i]) html += '<div class="md-text">' + renderInline(parts[i]) + '</div>'
    } else {
      const body = parts[i]
      const newline = body.indexOf('\n')
      let code = body
      if (newline >= 0 && /^[A-Za-z0-9_+#.-]*\s*$/.test(body.slice(0, newline))) {
        code = body.slice(newline + 1)
      }
      html += '<pre class="md-code"><code>' + escapeHtml(code.replace(/\n$/, '')) + '</code></pre>'
    }
  }
  return html || '<div class="md-text"></div>'
}

export function escapeText(text) {
  return escapeHtml(text).replace(/\n/g, '<br>')
}

function blocksToText(content, wantedType) {
  if (!Array.isArray(content)) return ''
  const wanted = wantedType || 'text'
  const out = []
  for (let i = 0; i < content.length; i++) {
    const block = content[i]
    if (!block || typeof block !== 'object') continue
    if (wanted === 'text') {
      if (block.type === 'text') out.push(block.text || '')
      else if (block.type === 'image') out.push('[图片]')
      else if (block.type === 'file') out.push('[文件]')
    } else if (wanted === 'reasoning') {
      if (block.type === 'reasoning') out.push(block.text || '')
    }
  }
  return out.join('\n').trim()
}

function reasonText(eventData) {
  const reason = eventData && eventData.reason
  if (!reason || typeof reason !== 'object') return ''
  if (reason.kind === 'error') {
    const failure = reason.failure || {}
    return failure.message || failure.reason || '本轮执行失败'
  }
  if (reason.kind === 'aborted') return '本轮已取消或中断'
  if (reason.kind === 'max-tokens') return '输出达到上限，本轮结束'
  return ''
}

// Build durable transcript items from the ordered Session events plus local
// prompt echoes that have not been observed on the durable log yet.
export function buildItems(events, echoes) {
  const items = []
  const toolNames = {}
  const seenRpcIds = {}
  for (let i = 0; i < events.length; i++) {
    const ev = events[i]
    if (!ev) continue
    const data = ev.data || {}
    if (ev.type === 'user/message') {
      const source = data.source || {}
      if (source.kind === 'user') {
        if (source.rpcId) seenRpcIds[source.rpcId] = true
        const text = blocksToText(data.content, 'text')
        if (text) items.push({ key: 'e' + ev.seq, kind: 'user', text: text })
      }
    } else if (ev.type === 'assistant/message') {
      const message = data.message || {}
      const text = blocksToText(message.content, 'text')
      const reasoning = blocksToText(message.content, 'reasoning')
      if (text || reasoning) {
        items.push({ key: 'e' + ev.seq, kind: 'assistant', text: text, reasoning: reasoning })
      }
    } else if (ev.type === 'tool/call') {
      toolNames[data.callId] = data.name
      items.push({
        key: 'e' + ev.seq,
        kind: 'tool-call',
        name: data.name || 'tool',
        args: data.arguments || '',
      })
    } else if (ev.type === 'tool/result') {
      const message = data.message || {}
      const callId = message.toolCallId || (message.source && message.source.callId)
      items.push({
        key: 'e' + ev.seq,
        kind: 'tool-result',
        text: blocksToText(message.content, 'text'),
        isError: !!(data.error || message.isError),
        name: toolNames[callId] || '',
      })
    } else if (ev.type === 'turn/end') {
      const text = reasonText(data)
      if (text) items.push({ key: 'e' + ev.seq, kind: 'notice', text: text })
    }
  }
  if (Array.isArray(echoes)) {
    for (let i = 0; i < echoes.length; i++) {
      const echo = echoes[i]
      if (seenRpcIds[echo.requestId]) continue
      items.push({
        key: 'echo:' + echo.requestId,
        kind: 'user',
        text: echo.text,
        pending: true,
      })
    }
  }
  return items
}

export function itemHtml(item) {
  let body = ''
  if (item.kind === 'user') {
    body =
      '<div class="bubble user-bubble' + (item.pending ? ' pending' : '') + '">' +
      escapeText(item.text) +
      (item.pending ? '<div class="pending-tag">发送中…</div>' : '') +
      '</div>'
  } else if (item.kind === 'assistant') {
    const reasoning = item.reasoning
      ? '<details class="reasoning"><summary title="展开或收起思考过程">思考</summary><div class="reasoning-body">' + escapeText(item.reasoning) + '</div></details>'
      : ''
    body = '<div class="bubble assistant-bubble">' + reasoning + renderMarkdown(item.text) + '</div>'
  } else if (item.kind === 'tool-call') {
    body =
      '<details class="tool-card"><summary title="展开或收起工具调用">' +
      '<span class="tool-label">调用</span>' +
      '<span class="tool-name">' + escapeHtml(item.name) + '</span>' +
      '</summary><pre>' + escapeHtml(item.args) + '</pre></details>'
  } else if (item.kind === 'tool-result') {
    body =
      '<details class="tool-card' + (item.isError ? ' error' : '') + '"><summary title="' + (item.isError ? '展开或收起失败的工具调用' : '展开或收起工具结果') + '">' +
      '<span class="tool-label">' + (item.isError ? '失败' : '结果') + '</span>' +
      (item.name ? '<span class="tool-name">' + escapeHtml(item.name) + '</span>' : '') +
      '</summary><pre>' + escapeHtml(item.text) + '</pre></details>'
  } else if (item.kind === 'notice') {
    body = '<div class="notice">' + escapeHtml(item.text) + '</div>'
  }
  return '<div class="msg ' + item.kind + '" data-key="' + escapeHtml(item.key) + '">' + body + '</div>'
}

export function liveAttemptHtml(attempt) {
  const reasoning = attempt.reasoning
    ? '<details class="reasoning"><summary title="展开或收起思考过程">思考</summary><div class="reasoning-body">' + escapeText(attempt.reasoning) + '</div></details>'
    : ''
  const text = attempt.text
    ? '<div class="md-text">' + escapeText(attempt.text) + '</div>'
    : ''
  return '<div class="msg assistant live"><div class="bubble assistant-bubble">' + reasoning + text + '</div></div>'
}
