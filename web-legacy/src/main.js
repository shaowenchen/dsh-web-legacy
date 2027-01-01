// DSH Legacy UI: a small, dependency-free client for DSH's existing Remote
// protocol. It runs on Safari 14 / iOS 14 WebViews where the modern frontend
// cannot execute.
import './style.css'
import {
  rpc,
  StreamMux,
  exchangeToken,
  uuid,
  isAuthError,
} from './api.js'
import {
  escapeHtml,
  escapeText,
  renderMarkdown,
  buildItems,
  itemHtml,
  liveAttemptHtml,
} from './render.js'

const app = document.getElementById('app')
app.innerHTML =
  '<div id="boot-view" class="view-center"><div id="boot-text" class="boot-text">正在连接 DSH…</div></div>' +
  '<div id="login-view" class="view-center hidden">' +
  '  <div class="login-card">' +
  '    <h1>DSH Legacy</h1>' +
  '    <p>此界面适用于 iOS 14 / Safari 14 等旧版 WebView。请粘贴启动日志里的登录链接（带 token），或直接输入 token。</p>' +
  '    <textarea id="token-input" rows="3" placeholder="http://…/?token=… 或 token" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>' +
  '    <button id="login-btn" class="btn primary" type="button" title="使用 token 或登录链接登录">登录</button>' +
  '    <div id="login-error" class="login-error"></div>' +
  '  </div>' +
  '</div>' +
  '<div id="main-view" class="main hidden">' +
  '  <header class="topbar">' +
  '    <button id="menu-btn" class="icon-btn" type="button" title="打开会话列表" aria-label="会话列表" aria-controls="sidebar" aria-expanded="false">☰</button>' +
  '    <div class="title-wrap">' +
  '      <div id="chat-title" class="chat-title">新会话</div>' +
  '      <div class="status-line"><span id="status-dot" class="dot"></span><span id="status-text">连接中</span></div>' +
  '    </div>' +
  '    <div class="top-actions">' +
  '      <button id="cancel-btn" class="btn subtle hidden" type="button" title="停止当前运行">停止</button>' +
  '      <button id="new-btn" class="btn" type="button" title="开始新会话">新建</button>' +
  '    </div>' +
  '  </header>' +
  '  <div class="main-body">' +
  '    <div id="sidebar-overlay" class="sidebar-overlay hidden"></div>' +
  '    <aside id="sidebar" class="sidebar" aria-label="会话列表">' +
  '      <div class="sidebar-head"><span>会话</span><button id="refresh-btn" class="link-btn" type="button" title="刷新会话列表">刷新</button></div>' +
  '      <div id="session-list" class="session-list"></div>' +
  '    </aside>' +
  '    <main class="chat">' +
  '      <div id="messages" class="messages"><div id="durable"></div><div id="live"></div></div>' +
  '      <div id="approvals" class="approvals"></div>' +
  '      <div id="error-bar" class="error-bar hidden"><span id="error-text" class="error-text"></span><button id="error-close" class="link-btn" type="button" title="关闭错误提示">关闭</button></div>' +
  '      <footer class="composer">' +
  '        <textarea id="input" class="input" rows="1" placeholder="输入消息…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>' +
  '        <button id="send-btn" class="send-btn" type="button" title="发送消息">发送</button>' +
  '      </footer>' +
  '    </main>' +
  '  </div>' +
  '</div>'

const ui = {
  bootView: document.getElementById('boot-view'),
  bootText: document.getElementById('boot-text'),
  loginView: document.getElementById('login-view'),
  loginBtn: document.getElementById('login-btn'),
  loginError: document.getElementById('login-error'),
  tokenInput: document.getElementById('token-input'),
  mainView: document.getElementById('main-view'),
  menuBtn: document.getElementById('menu-btn'),
  chatTitle: document.getElementById('chat-title'),
  statusDot: document.getElementById('status-dot'),
  statusText: document.getElementById('status-text'),
  cancelBtn: document.getElementById('cancel-btn'),
  newBtn: document.getElementById('new-btn'),
  sidebar: document.getElementById('sidebar'),
  sidebarOverlay: document.getElementById('sidebar-overlay'),
  refreshBtn: document.getElementById('refresh-btn'),
  sessionList: document.getElementById('session-list'),
  messages: document.getElementById('messages'),
  durable: document.getElementById('durable'),
  live: document.getElementById('live'),
  approvals: document.getElementById('approvals'),
  errorBar: document.getElementById('error-bar'),
  errorText: document.getElementById('error-text'),
  errorClose: document.getElementById('error-close'),
  input: document.getElementById('input'),
  sendBtn: document.getElementById('send-btn'),
}

const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0)
const raf = window.requestAnimationFrame
  ? function (callback) { return window.requestAnimationFrame(callback) }
  : function (callback) { return setTimeout(callback, 16) }

const state = {
  auth: 'checking',
  authError: '',
  loginBusy: false,
  bootText: '正在连接 DSH…',
  connected: false,
  sessions: [],
  sessionsLoading: false,
  sessionId: null,
  title: '',
  events: [],
  echoes: [],
  live: new Map(),
  running: false,
  streaming: false,
  sending: false,
  approvals: new Map(),
  approvalBusy: {},
  approvalCounter: 0,
  eventClientId: null,
  followHandle: null,
  followToken: 0,
  error: '',
  autoScroll: true,
  sidebarOpen: false,
}

const mux = new StreamMux(function (status) {
  state.connected = status === 'connected'
  if (state.auth === 'ready') renderHeader()
})

let eventsHandle = null
let eventsRetryTimer = null
let sessionRefreshTimer = null

// ── small DOM helpers ───────────────────────────────────────────────────

function setHidden(node, hidden) {
  if (hidden) node.classList.add('hidden')
  else node.classList.remove('hidden')
}

function closestWith(node, attribute) {
  let current = node
  while (current && current !== document) {
    if (current.getAttribute && current.getAttribute(attribute) !== null) return current
    current = current.parentNode
  }
  return null
}

function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

function formatTime(ts) {
  if (typeof ts !== 'number' || !isFinite(ts)) return ''
  const date = new Date(ts)
  const now = new Date()
  if (date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()) {
    return pad2(date.getHours()) + ':' + pad2(date.getMinutes())
  }
  return date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate()
}

function readHashSession() {
  const match = /^#s=(.+)$/.exec(location.hash || '')
  if (!match) return null
  try { return decodeURIComponent(match[1]) } catch (error) { return match[1] }
}

function writeHash(sessionId) {
  const target = '#s=' + encodeURIComponent(sessionId)
  if (location.hash === target) return
  try {
    history.replaceState(null, '', location.pathname + location.search + target)
  } catch (error) {
    location.hash = target
  }
}

function takeTokenFromLocation() {
  const search = location.search || ''
  const match = /[?&]token=([^&#]*)/.exec(search)
  if (!match) return ''
  let token = match[1]
  try { token = decodeURIComponent(token.replace(/\+/g, ' ')) } catch (error) {}
  const parts = search.replace(/^\?/, '').split('&').filter(function (part) {
    return part && !/^token=/.test(part)
  })
  const clean = location.pathname + (parts.length ? '?' + parts.join('&') : '') + location.hash
  try { history.replaceState(null, '', clean) } catch (error) {}
  return token
}

function getTimeZone() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (typeof zone === 'string' && zone) return zone
  } catch (error) {}
  return undefined
}

// ── viewport height for iOS WebView keyboards ───────────────────────────

function updateViewportHeight() {
  const height = window.visualViewport ? window.visualViewport.height : window.innerHeight
  document.documentElement.style.setProperty('--vh', (height * 0.01) + 'px')
  if (state.autoScroll && state.auth === 'ready') scrollToBottom()
}

// ── auth views ──────────────────────────────────────────────────────────

function renderAuth() {
  setHidden(ui.bootView, state.auth !== 'checking')
  setHidden(ui.loginView, state.auth !== 'required')
  setHidden(ui.mainView, state.auth !== 'ready')
  if (state.auth === 'checking') {
    ui.bootText.textContent = state.bootText || '正在连接 DSH…'
  }
  if (state.auth === 'required') {
    ui.loginBtn.disabled = state.loginBusy
    ui.loginBtn.textContent = state.loginBusy ? '登录中' : '登录'
    ui.loginBtn.title = state.loginBusy ? '正在登录 DSH' : '使用 token 或登录链接登录'
    ui.loginBtn.setAttribute('aria-busy', state.loginBusy ? 'true' : 'false')
    ui.loginError.textContent = state.authError || ''
  }
}

function enterAuthRequired(message) {
  state.auth = 'required'
  state.authError = message || ''
  state.error = ''
  state.connected = false
  state.bootText = '正在连接 DSH…'
  state.followToken += 1
  if (state.followHandle) {
    try { state.followHandle.close() } catch (error) {}
    state.followHandle = null
  }
  eventsHandle = null
  state.eventClientId = null
  state.approvals.clear()
  mux.stop()
  renderAuth()
}

function submitLogin() {
  if (state.loginBusy) return
  const raw = ui.tokenInput.value.trim()
  if (!raw) {
    state.authError = '请输入 token 或登录链接'
    renderAuth()
    return
  }
  const match = /[?&]token=([^&#\s]+)/.exec(raw)
  let token = raw
  if (match) {
    try { token = decodeURIComponent(match[1]) } catch (error) { token = match[1] }
  }
  state.loginBusy = true
  state.authError = ''
  renderAuth()
  exchangeToken(token).then(function () {
    return probeAndStart()
  }).then(function () {
    state.loginBusy = false
    ui.tokenInput.value = ''
    renderAuth()
  }).catch(function (error) {
    state.loginBusy = false
    state.authError = isAuthError(error)
      ? 'token 无效或已过期'
      : '登录失败：' + (error && error.message ? error.message : String(error))
    renderAuth()
  })
}

// ── data loading ────────────────────────────────────────────────────────

function normalizeSessions(value) {
  const items = value && Array.isArray(value.items) ? value.items : []
  const copy = items.slice()
  copy.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0) })
  return copy
}

function rowTitle(row) {
  const values = row && row.projections && row.projections.values
  return values && typeof values.title === 'string' ? values.title : ''
}

function visibleSessions() {
  return state.sessions.filter(function (row) { return row && row.blank !== true })
}

function findSession(sessionId) {
  for (let i = 0; i < state.sessions.length; i++) {
    if (state.sessions[i].sessionId === sessionId) return state.sessions[i]
  }
  return null
}

function probeAndStart() {
  return rpc('session/list', { _request: {} }).then(function (value) {
    state.sessions = normalizeSessions(value)
    state.auth = 'ready'
    state.authError = ''
    state.error = ''
    state.sessionsLoading = false
    state.connected = false
    mux.start()
    startEvents()
    renderAuth()
    renderAll()
    openInitial()
  })
}

function loadSessions() {
  if (state.sessionsLoading || state.auth !== 'ready') return Promise.resolve()
  state.sessionsLoading = true
  return rpc('session/list', { _request: {} }).then(function (value) {
    state.sessions = normalizeSessions(value)
    state.sessionsLoading = false
    renderSessions()
  }).catch(function (error) {
    state.sessionsLoading = false
    handleError(error)
  })
}

function scheduleSessionRefresh() {
  if (sessionRefreshTimer) return
  sessionRefreshTimer = setTimeout(function () {
    sessionRefreshTimer = null
    loadSessions()
  }, 500)
}

function openInitial() {
  const hashId = readHashSession()
  if (hashId) {
    openSession(hashId)
    return
  }
  const first = visibleSessions()[0]
  if (first) {
    openSession(first.sessionId)
    return
  }
  renderAll()
}

function openSession(sessionId) {
  closeSidebar()
  if (state.sessionId === sessionId && (state.followHandle || state.streaming)) return
  if (state.followHandle) {
    try { state.followHandle.close() } catch (error) {}
    state.followHandle = null
  }
  state.followToken += 1
  state.sessionId = sessionId
  state.title = rowTitle(findSession(sessionId)) || ''
  state.events = []
  state.echoes = []
  state.live = new Map()
  state.running = false
  state.streaming = false
  state.error = ''
  state.autoScroll = true
  state.approvalCounter = 0
  writeHash(sessionId)
  renderAll()
  openFollow(sessionId)
}

function openFollow(sessionId) {
  const token = ++state.followToken
  state.streaming = false
  const args = {
    request: {
      address: { kind: 'session', sessionId: sessionId },
      activate: true,
      assistantStream: true,
      maxMessages: 120,
      turnWindow: { minMessages: 50, minTurns: 2 },
    },
  }
  state.followHandle = mux.open('session/follow', args, {
    onItem: function (frame) {
      if (state.followToken !== token || state.sessionId !== sessionId) return
      handleFollowFrame(frame)
    },
    onEnd: function () {
      if (state.followToken !== token || state.sessionId !== sessionId) return
      state.followHandle = null
      state.streaming = false
      state.error = '会话流已结束'
      renderError()
      renderHeader()
    },
    onError: function (error) {
      if (state.followToken !== token || state.sessionId !== sessionId) return
      state.followHandle = null
      state.streaming = false
      state.error = '会话流错误：' + ((error && error.message) || '未知错误')
      renderError()
      renderHeader()
    },
  })
  renderHeader()
}

function hasRpcId(events, requestId) {
  for (let i = 0; i < events.length; i++) {
    const ev = events[i]
    if (ev && ev.type === 'user/message') {
      const source = ev.data && ev.data.source
      if (source && source.rpcId === requestId) return true
    }
  }
  return false
}

function computeRunning(events) {
  let running = false
  for (let i = 0; i < events.length; i++) {
    const ev = events[i]
    if (!ev) continue
    if (ev.type === 'turn/start') running = true
    else if (ev.type === 'turn/end') running = false
  }
  return running
}

function refreshState() {
  const sessionId = state.sessionId
  if (!sessionId || state.auth !== 'ready') return
  rpc('session/state', { request: { sessionId: sessionId } }).then(function (value) {
    if (state.sessionId !== sessionId || !value) return
    state.running = !!value.running
    renderHeader()
  }).catch(function () {
    // passive state is advisory; follow events remain the source of truth
  })
}

// ── session follow stream ───────────────────────────────────────────────

function applyBaselineAssistant(baseline) {
  state.live = new Map()
  if (!baseline || !baseline.activeAttempt) return
  const attempt = baseline.activeAttempt
  let text = ''
  let reasoning = ''
  const records = Array.isArray(attempt.stream) ? attempt.stream : []
  for (let i = 0; i < records.length; i++) {
    const record = records[i]
    if (!record) continue
    if (record.type === 'text-chunks' && Array.isArray(record.texts)) {
      text += record.texts.join('')
    } else if (record.type === 'reasoning-chunks' && Array.isArray(record.texts)) {
      reasoning += record.texts.join('')
    } else if (record.type === 'chunk' && record.chunk) {
      if (record.chunk.type === 'text-delta') text += record.chunk.text || ''
      else if (record.chunk.type === 'reasoning-delta') reasoning += record.chunk.text || ''
    }
  }
  state.live.set(attempt.attemptId, {
    attemptId: attempt.attemptId,
    turn: attempt.turn,
    step: attempt.step,
    text: text,
    reasoning: reasoning,
  })
}

function handleAssistantFrame(frame) {
  if (!frame || typeof frame.type !== 'string') return
  if (frame.type === 'start') {
    state.live.set(frame.attemptId, {
      attemptId: frame.attemptId,
      turn: frame.turn,
      step: frame.step,
      text: '',
      reasoning: '',
    })
  } else if (frame.type === 'chunk') {
    let attempt = state.live.get(frame.attemptId)
    if (!attempt) {
      attempt = { attemptId: frame.attemptId, turn: null, step: null, text: '', reasoning: '' }
      state.live.set(frame.attemptId, attempt)
    }
    const chunk = frame.chunk || {}
    if (chunk.type === 'text-delta') attempt.text += chunk.text || ''
    else if (chunk.type === 'reasoning-delta') attempt.reasoning += chunk.text || ''
  } else if (frame.type === 'end') {
    state.live.delete(frame.attemptId)
  }
  scheduleLive()
}

function handleEventEffects(ev) {
  if (!ev) return
  const data = ev.data || {}
  if (ev.type === 'user/message') {
    const source = data.source || {}
    if (source.rpcId) {
      state.echoes = state.echoes.filter(function (echo) { return echo.requestId !== source.rpcId })
    }
  } else if (ev.type === 'assistant/message' || ev.type === 'assistant/attempt') {
    state.live.forEach(function (attempt, id) {
      if (attempt.turn === data.turn && attempt.step === data.step) state.live.delete(id)
    })
  } else if (ev.type === 'turn/start') {
    state.running = true
  } else if (ev.type === 'turn/end') {
    state.running = false
    state.live.clear()
    scheduleSessionRefresh()
  } else if (ev.type === 'session/title') {
    if (typeof data.title === 'string') state.title = data.title
  }
}

function handleFollowFrame(frame) {
  if (!frame || typeof frame.type !== 'string') return
  if (frame.type === 'snapshot') {
    const records = Array.isArray(frame.records) ? frame.records : []
    const events = []
    for (let i = 0; i < records.length; i++) {
      const record = records[i]
      if (record && record.event && typeof record.event.seq === 'number') events.push(record.event)
    }
    events.sort(function (a, b) { return a.seq - b.seq })
    state.events = events
    state.echoes = state.echoes.filter(function (echo) { return !hasRpcId(events, echo.requestId) })
    state.streaming = true
    state.error = ''
    if (frame.projections && frame.projections.values && typeof frame.projections.values.title === 'string') {
      state.title = frame.projections.values.title
    } else if (!state.title && frame.header && frame.header.id) {
      state.title = rowTitle(findSession(frame.header.id)) || ''
    }
    applyBaselineAssistant(frame.assistantStream)
    state.running = computeRunning(events)
    state.autoScroll = true
    renderAll()
    refreshState()
  } else if (frame.type === 'event') {
    const ev = frame.event
    if (!ev || typeof ev.seq !== 'number') return
    let exists = false
    for (let i = 0; i < state.events.length; i++) {
      if (state.events[i].seq === ev.seq) { exists = true; break }
    }
    if (!exists) {
      state.events.push(ev)
      state.events.sort(function (a, b) { return a.seq - b.seq })
    }
    handleEventEffects(ev)
    renderDurable()
    renderLive()
    renderHeader()
  } else if (frame.type === 'assistant-stream') {
    handleAssistantFrame(frame.frame)
  }
}

// ── global forwarded events ($events): approvals and waterfall delegation ──

function startEvents() {
  if (eventsHandle || state.auth !== 'ready') return
  state.eventClientId = null
  eventsHandle = mux.open('$events', {}, {
    onItem: handleEventFrame,
    onEnd: function () {
      eventsHandle = null
      scheduleEventsRetry()
    },
    onError: function (error) {
      eventsHandle = null
      if (error && error.message) console.warn('dsh legacy: $events stream failed:', error.message)
      scheduleEventsRetry()
    },
  })
}

function scheduleEventsRetry() {
  if (eventsRetryTimer) return
  eventsRetryTimer = setTimeout(function () {
    eventsRetryTimer = null
    if (state.auth === 'ready') startEvents()
  }, 2000)
}

function pickDisplayReason(request) {
  if (!request) return ''
  const display = request.displayReason
  if (display && typeof display === 'object') {
    const keys = ['zh', 'zh-CN', 'zh-Hans', 'en']
    for (let i = 0; i < keys.length; i++) {
      if (typeof display[keys[i]] === 'string' && display[keys[i]]) return display[keys[i]]
    }
  }
  return typeof request.reason === 'string' ? request.reason : ''
}

function handleEventFrame(frame) {
  if (!frame || typeof frame.type !== 'string') return
  if (frame.type === 'ready') {
    state.eventClientId = frame.clientId
    state.approvals.clear()
    state.approvalBusy = {}
    renderApprovals()
    return
  }
  if (frame.type === 'waterfall') {
    if (frame.event === 'approval/request') {
      state.approvalCounter += 1
      state.approvals.set(frame.eventId, {
        eventId: frame.eventId,
        order: state.approvalCounter,
        toolName: (frame.request && frame.request.toolName) || 'tool',
        callId: frame.request && frame.request.callId,
        reason: pickDisplayReason(frame.request),
      })
      renderApprovals()
    } else if (state.eventClientId) {
      // Not handled by the legacy UI: delegate to the next answerer.
      rpc('$events/result', {
        clientId: state.eventClientId,
        eventId: frame.eventId,
        outcome: { kind: 'next' },
      }).catch(function () {})
    }
    return
  }
  if (frame.type === 'cancel') {
    if (state.approvals.delete(frame.eventId)) renderApprovals()
  }
}

function answerApproval(eventId, allow) {
  if (!state.eventClientId || state.approvalBusy[eventId]) return
  state.approvalBusy[eventId] = true
  renderApprovals()
  rpc('$events/result', {
    clientId: state.eventClientId,
    eventId: eventId,
    outcome: { kind: 'result', value: allow ? 'allowed-once' : 'rejected' },
  }).then(function () {
    delete state.approvalBusy[eventId]
    state.approvals.delete(eventId)
    renderApprovals()
  }).catch(function (error) {
    delete state.approvalBusy[eventId]
    handleError(error)
    renderApprovals()
  })
}

// ── sending prompts and managing sessions ───────────────────────────────

function ensureSession() {
  if (state.sessionId) return Promise.resolve(state.sessionId)
  return rpc('session/create', { request: {} }).then(function (value) {
    if (!value || !value.sessionId) throw new Error('创建会话未返回 sessionId')
    const sessionId = value.sessionId
    openSession(sessionId)
    loadSessions()
    return sessionId
  })
}

function sendCurrent() {
  if (state.sending || state.auth !== 'ready') return
  const text = ui.input.value.replace(/\s+$/, '')
  if (!text || !text.trim()) return
  const requestId = uuid()
  state.sending = true
  state.error = ''
  state.autoScroll = true
  ui.input.value = ''
  autoGrowInput()
  renderError()
  renderHeader()
  ensureSession().then(function (sessionId) {
    state.echoes.push({ requestId: requestId, text: text })
    renderDurable()
    return rpc('session/prompt', {
      request: {
        requestId: requestId,
        sessionId: sessionId,
        mode: 'queue',
        content: [{ type: 'text', text: text }],
        clientTimeZone: getTimeZone(),
      },
    })
  }).then(function () {
    state.sending = false
    renderHeader()
    setTimeout(refreshState, 120)
  }).catch(function (error) {
    state.sending = false
    state.echoes = state.echoes.filter(function (echo) { return echo.requestId !== requestId })
    if (isAuthError(error)) {
      handleError(error)
      return
    }
    if (!ui.input.value) {
      ui.input.value = text
      autoGrowInput()
    }
    state.error = '发送失败：' + ((error && error.message) || String(error))
    renderDurable()
    renderError()
    renderHeader()
  })
}

function newSession() {
  closeSidebar()
  if (state.sessionId && state.events.length === 0 && !state.running) {
    focusInput()
    return
  }
  state.error = ''
  renderError()
  rpc('session/create', { request: {} }).then(function (value) {
    if (!value || !value.sessionId) throw new Error('创建会话未返回 sessionId')
    openSession(value.sessionId)
    loadSessions()
    focusInput()
  }).catch(handleError)
}

function cancelCurrent() {
  const sessionId = state.sessionId
  if (!sessionId) return
  rpc('session/cancel', { request: { sessionId: sessionId } }).then(function () {
    setTimeout(refreshState, 120)
  }).catch(handleError)
}

function handleError(error) {
  if (isAuthError(error)) {
    enterAuthRequired('登录已失效，请重新登录')
    return
  }
  state.error = (error && error.message) ? error.message : String(error)
  renderError()
}

// ── rendering ───────────────────────────────────────────────────────────

function renderAll() {
  renderHeader()
  renderSessions()
  renderDurable()
  renderLive()
  renderApprovals()
  renderError()
}

function renderHeader() {
  if (state.auth !== 'ready') return
  ui.chatTitle.textContent = state.title || (state.sessionId ? '未命名会话' : '新会话')
  let statusText = '连接中…'
  let dotClass = ''
  if (state.connected) {
    if (state.running) { statusText = '运行中'; dotClass = 'working' }
    else if (state.streaming) { statusText = '已连接'; dotClass = 'connected' }
    else { statusText = '空闲'; dotClass = 'connected' }
  } else if (state.auth === 'ready') {
    statusText = '连接中断，重连中…'
    dotClass = 'offline'
  }
  ui.statusDot.className = 'dot ' + dotClass
  ui.statusText.textContent = statusText
  setHidden(ui.cancelBtn, !(state.running && state.sessionId))
  ui.sendBtn.disabled = state.sending
  ui.sendBtn.setAttribute('aria-busy', state.sending ? 'true' : 'false')
}

function renderSessions() {
  const rows = visibleSessions()
  if (!rows.length) {
    ui.sessionList.innerHTML = '<div class="session-empty">暂无历史会话</div>'
    return
  }
  let html = ''
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]
    const title = rowTitle(row) || '未命名会话'
    const active = row.sessionId === state.sessionId ? ' active' : ''
    html +=
      '<button class="session-item' + active + '" type="button" data-session-id="' + escapeHtml(row.sessionId) + '" title="打开会话：' + escapeHtml(title) + '">' +
      '<span class="session-title">' + escapeHtml(title) + '</span>' +
      '<span class="session-meta">' + escapeHtml(formatTime(row.updatedAt)) + '</span>' +
      '</button>'
  }
  ui.sessionList.innerHTML = html
}

function renderDurable() {
  const items = buildItems(state.events, state.echoes)
  let html = ''
  for (let i = 0; i < items.length; i++) html += itemHtml(items[i])
  if (!items.length) {
    html = '<div class="empty-hint">' + (state.sessionId ? '暂无消息' : '输入消息即可开始新会话') + '</div>'
  }
  ui.durable.innerHTML = html
  if (state.autoScroll) scrollToBottom()
}

function renderLive() {
  let html = ''
  state.live.forEach(function (attempt) {
    if (!attempt.text && !attempt.reasoning) return
    html += liveAttemptHtml(attempt)
  })
  if (!html && state.streaming && (state.live.size > 0 || state.running)) {
    html = '<div class="msg assistant live"><div class="bubble assistant-bubble typing">思考中…</div></div>'
  }
  ui.live.innerHTML = html
  if (state.autoScroll) scrollToBottom()
}

let liveFramePending = false
function scheduleLive() {
  if (liveFramePending) return
  liveFramePending = true
  raf(function () {
    liveFramePending = false
    renderLive()
    renderHeader()
  })
}

function renderApprovals() {
  const ids = []
  state.approvals.forEach(function (approval, id) { ids.push(id) })
  if (!ids.length) {
    ui.approvals.innerHTML = ''
    return
  }
  ids.sort(function (a, b) {
    const left = state.approvals.get(a)
    const right = state.approvals.get(b)
    return (left.order || 0) - (right.order || 0)
  })
  let html = ''
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    const approval = state.approvals.get(id)
    const busy = !!state.approvalBusy[id]
    html +=
      '<div class="approval-card">' +
      '<div class="approval-title">需要批准：' + escapeHtml(approval.toolName) + '</div>' +
      (approval.reason ? '<div class="approval-reason">' + escapeHtml(approval.reason) + '</div>' : '') +
      '<div class="approval-actions">' +
      '<button type="button" class="btn subtle" data-approval-id="' + escapeHtml(id) + '" data-decision="reject"' + (busy ? ' disabled' : '') + ' title="拒绝此次工具调用">拒绝</button>' +
      '<button type="button" class="btn primary" data-approval-id="' + escapeHtml(id) + '" data-decision="allow"' + (busy ? ' disabled' : '') + ' title="允许一次该工具调用">允许</button>' +
      '</div></div>'
  }
  ui.approvals.innerHTML = html
}

function renderError() {
  if (!state.error) {
    ui.errorBar.classList.add('hidden')
    ui.errorText.textContent = ''
    return
  }
  ui.errorText.textContent = state.error
  ui.errorBar.classList.remove('hidden')
}

function scrollToBottom() {
  ui.messages.scrollTop = ui.messages.scrollHeight
}

function nearBottom() {
  return ui.messages.scrollHeight - ui.messages.scrollTop - ui.messages.clientHeight < 80
}

function openSidebar() {
  state.sidebarOpen = true
  ui.sidebar.classList.add('open')
  ui.sidebarOverlay.classList.remove('hidden')
  ui.menuBtn.setAttribute('aria-expanded', 'true')
}

function closeSidebar() {
  state.sidebarOpen = false
  ui.sidebar.classList.remove('open')
  ui.sidebarOverlay.classList.add('hidden')
  ui.menuBtn.setAttribute('aria-expanded', 'false')
}

function focusInput() {
  if (isTouch) return
  setTimeout(function () {
    try { ui.input.focus() } catch (error) {}
  }, 0)
}

function autoGrowInput() {
  ui.input.style.height = 'auto'
  const height = Math.min(120, Math.max(40, ui.input.scrollHeight))
  ui.input.style.height = height + 'px'
}

// ── event wiring (bound once; the shell is never recreated) ─────────────

ui.menuBtn.addEventListener('click', function () {
  if (state.sidebarOpen) closeSidebar()
  else openSidebar()
})
ui.sidebarOverlay.addEventListener('click', closeSidebar)
ui.sessionList.addEventListener('click', function (event) {
  const node = closestWith(event.target, 'data-session-id')
  if (!node) return
  openSession(node.getAttribute('data-session-id'))
})
ui.refreshBtn.addEventListener('click', function () { loadSessions() })
ui.newBtn.addEventListener('click', newSession)
ui.cancelBtn.addEventListener('click', cancelCurrent)
ui.sendBtn.addEventListener('click', sendCurrent)
ui.errorClose.addEventListener('click', function () {
  state.error = ''
  renderError()
})
ui.approvals.addEventListener('click', function (event) {
  const node = closestWith(event.target, 'data-approval-id')
  if (!node) return
  const eventId = node.getAttribute('data-approval-id')
  const allow = node.getAttribute('data-decision') === 'allow'
  answerApproval(eventId, allow)
})
ui.input.addEventListener('input', function () {
  autoGrowInput()
  renderHeader()
})
ui.input.addEventListener('keydown', function (event) {
  if (event.key === 'Enter' && !event.shiftKey && !isTouch) {
    event.preventDefault()
    sendCurrent()
  }
})
ui.input.addEventListener('focus', function () {
  if (state.autoScroll) setTimeout(scrollToBottom, 80)
})
ui.messages.addEventListener('scroll', function () {
  state.autoScroll = nearBottom()
})
ui.loginBtn.addEventListener('click', submitLogin)
ui.tokenInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    submitLogin()
  }
})
window.addEventListener('hashchange', function () {
  if (state.auth !== 'ready') return
  const id = readHashSession()
  if (id && id !== state.sessionId) openSession(id)
})
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && state.sidebarOpen) closeSidebar()
})
document.addEventListener('visibilitychange', function () {
  if (!document.hidden && state.auth === 'ready') loadSessions()
})
window.addEventListener('resize', updateViewportHeight)
window.addEventListener('orientationchange', updateViewportHeight)
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', updateViewportHeight)
  window.visualViewport.addEventListener('scroll', updateViewportHeight)
}

// ── boot ────────────────────────────────────────────────────────────────

function boot() {
  updateViewportHeight()
  renderAuth()
  const inlineToken = takeTokenFromLocation()
  if (inlineToken) {
    state.bootText = '正在登录…'
    renderAuth()
    exchangeToken(inlineToken).then(function () {
      return probeAndStart()
    }).catch(function (error) {
      enterAuthRequired(isAuthError(error)
        ? 'token 无效或已过期'
        : '登录失败：' + (error && error.message ? error.message : String(error)))
    })
    return
  }
  probeAndStart().catch(function (error) {
    if (isAuthError(error)) {
      enterAuthRequired('')
    } else {
      enterAuthRequired('连接失败：' + (error && error.message ? error.message : String(error)))
    }
  })
}

boot()
