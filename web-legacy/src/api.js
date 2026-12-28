// Transport helpers for the legacy UI. They speak the same wire protocol as the
// modern DSH web client, but only use APIs that exist in Safari 14 / iOS 14.
// Every request goes through /legacy-api, which the Host plugin forwards to
// DSH's /api (or a configured dsh-webapi bridge).

export const API_BASE = '/legacy-api'

function makeError(message, props) {
  const error = new Error(message || 'request failed')
  if (props) {
    for (const key in props) {
      if (Object.prototype.hasOwnProperty.call(props, key)) error[key] = props[key]
    }
  }
  return error
}

export function httpError(status, message) {
  return makeError(message || 'HTTP ' + status, { isHttp: true, status: status })
}

export function rpcError(code, message, details) {
  return makeError(message || code || 'RPC failed', { isRpc: true, code: code, details: details })
}

export function isAuthError(error) {
  return !!(error && error.isHttp && (error.status === 401 || error.status === 403 || error.status === 503))
}

export function uuid() {
  const c = typeof crypto !== 'undefined' ? crypto : null
  if (c && typeof c.randomUUID === 'function') {
    try {
      return c.randomUUID()
    } catch (error) {
      // fall through to the manual implementation
    }
  }
  const bytes = new Uint8Array(16)
  if (c && typeof c.getRandomValues === 'function') {
    c.getRandomValues(bytes)
  } else {
    for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256)
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = []
  for (let j = 0; j < 16; j++) hex.push((bytes[j] + 0x100).toString(16).slice(1))
  return (
    hex.slice(0, 4).join('') + '-' +
    hex.slice(4, 6).join('') + '-' +
    hex.slice(6, 8).join('') + '-' +
    hex.slice(8, 10).join('') + '-' +
    hex.slice(10, 16).join('')
  )
}

// One unary Remote call: POST /legacy-api/<endpoint> with the Connection
// client-request envelope and `{ args }` payload.
export function rpc(endpoint, args) {
  const rpcId = uuid()
  const body = JSON.stringify({
    type: 'client-request',
    rpcId: rpcId,
    method: endpoint,
    payload: { args: args || {} },
  })
  return fetch(API_BASE + '/' + endpoint, {
    method: 'POST',
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { 'content-type': 'application/json' },
    body: body,
  }).then(function (response) {
    if (!response.ok) {
      return response.text().then(
        function (text) { throw httpError(response.status, text ? text.slice(0, 200) : undefined) },
        function () { throw httpError(response.status) },
      )
    }
    return response.text()
  }).then(function (text) {
    let envelope
    try {
      envelope = JSON.parse(text)
    } catch (error) {
      throw makeError('invalid response from ' + endpoint)
    }
    if (!envelope || envelope.type !== 'server-response' || envelope.rpcId !== rpcId) {
      throw makeError('unexpected response envelope from ' + endpoint)
    }
    const result = envelope.result
    if (!result || typeof result !== 'object') throw makeError('missing result from ' + endpoint)
    if (result.ok === true) return result.value
    const failure = result.error || {}
    throw rpcError(failure.code, failure.message, failure.details)
  })
}

// Token exchange uses DSH's original browser login: GET /?token=... answers 303
// with the signed Cookie and redirects to the app root. The redirect target's
// HTML is ignored; only the Set-Cookie side effect matters.
export function exchangeToken(token) {
  return fetch('/?token=' + encodeURIComponent(token), {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
  }).then(function (response) {
    if (!response.ok) throw httpError(response.status, '登录 token 无效或已过期')
    return true
  })
}

// Multiplexed Remote streams over one WebSocket. Logical streams survive a
// physical socket loss: on reconnect every still-open stream is re-opened and
// the Host answers with a fresh opening frame (snapshot / ready).
export function StreamMux(onState) {
  this.onState = onState || function () {}
  this.streams = new Map()
  this.counter = 0
  this.socket = null
  this.connected = false
  this.retry = 0
  this.stopped = true
  this.timer = null
}

StreamMux.prototype.start = function () {
  if (!this.stopped) return
  this.stopped = false
  this._connect()
}

StreamMux.prototype.stop = function () {
  this.stopped = true
  if (this.timer) {
    clearTimeout(this.timer)
    this.timer = null
  }
  this.streams.clear()
  if (this.socket) {
    const socket = this.socket
    this.socket = null
    try { socket.close() } catch (error) {}
  }
  this.connected = false
}

StreamMux.prototype._url = function () {
  const scheme = location.protocol === 'https:' ? 'wss://' : 'ws://'
  return scheme + location.host + API_BASE + '/remote.mux'
}

StreamMux.prototype._connect = function () {
  if (this.stopped) return
  const self = this
  let socket
  try {
    socket = new WebSocket(this._url())
  } catch (error) {
    this._scheduleReconnect()
    return
  }
  this.socket = socket
  socket.onopen = function () {
    if (self.socket !== socket) return
    self.connected = true
    self.retry = 0
    self.onState('connected')
    self.streams.forEach(function (stream) { self._sendOpen(stream) })
  }
  socket.onmessage = function (event) {
    if (self.socket !== socket) return
    let message
    try {
      message = JSON.parse(event.data)
    } catch (error) {
      return
    }
    if (!message || typeof message.streamId !== 'string') return
    const stream = self.streams.get(message.streamId)
    if (!stream) return
    const handlers = stream.handlers || {}
    if (message.type === 'item') {
      if (handlers.onItem) handlers.onItem(message.value)
    } else if (message.type === 'end') {
      self.streams.delete(message.streamId)
      if (handlers.onEnd) handlers.onEnd()
    } else if (message.type === 'error') {
      self.streams.delete(message.streamId)
      if (handlers.onError) handlers.onError(message.error || { code: 'gateway/error', message: 'stream error' })
    }
  }
  socket.onclose = function () {
    if (self.socket !== socket) return
    self.socket = null
    self.connected = false
    self.onState('disconnected')
    self._scheduleReconnect()
  }
  socket.onerror = function () {
    // onclose always follows and drives reconnection.
  }
}

StreamMux.prototype._scheduleReconnect = function () {
  if (this.stopped || this.timer) return
  const self = this
  this.retry += 1
  const delay = Math.min(10000, 400 * Math.pow(2, Math.min(this.retry, 5)))
  this.onState('connecting')
  this.timer = setTimeout(function () {
    self.timer = null
    if (!self.stopped && !self.socket) self._connect()
  }, delay)
}

StreamMux.prototype.open = function (endpoint, args, handlers) {
  const self = this
  this.counter += 1
  const stream = {
    id: 's' + this.counter,
    endpoint: endpoint,
    args: args || {},
    handlers: handlers || {},
    active: true,
  }
  this.streams.set(stream.id, stream)
  if (this.connected) this._sendOpen(stream)
  return {
    id: stream.id,
    close: function () {
      if (!self.streams.has(stream.id)) return
      self.streams.delete(stream.id)
      if (self.connected) self._send({ type: 'cancel', streamId: stream.id })
    },
  }
}

StreamMux.prototype._sendOpen = function (stream) {
  this._send({
    type: 'open',
    streamId: stream.id,
    endpoint: stream.endpoint,
    payload: { args: stream.args },
  })
}

StreamMux.prototype._send = function (message) {
  if (!this.socket || this.socket.readyState !== 1) return
  try {
    this.socket.send(JSON.stringify(message))
  } catch (error) {
    // the socket's close handler owns recovery
  }
}
