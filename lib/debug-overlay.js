// Self-contained debug overlay injected into the legacy index page. It must run
// on Safari 14, so keep this function free of optional chaining, nullish
// coalescing, class fields and other syntax newer than ES2019. The Host injects
// it as an inline classic script before the shell boot scripts.
//
// It stays collapsed by default, turns red once an error is recorded, and lets
// the user copy one consolidated report to send back for diagnosis.
function installLegacyDebug(config) {
  if (window.__DSH_LEGACY_DEBUG_INSTALLED__) return
  window.__DSH_LEGACY_DEBUG_INSTALLED__ = true
  var MAX_ENTRIES = 40
  var errors = []
  var seen = {}
  var host = null
  var shadow = null
  var panel = null
  var toggle = null
  var listEl = null
  var metaEl = null
  var statusEl = null
  var countEl = null
  var open = false
  var suppressed = 0
  var drag = null
  var suppressClickUntil = 0
  var DRAG_KEY = 'dsh-legacy-debug-position-v1'

  function redactTokens(text) {
    return String(text == null ? '' : text).replace(/([?&]token=)[^&#\s]*/g, '$1<redacted>')
  }

  function isErrorLike(value) {
    return value instanceof Error ||
      (value !== null && typeof value === 'object' && typeof value.message === 'string' && typeof value.name === 'string')
  }

  function errorText(error) {
    if (!error) return ''
    if (typeof error === 'string') return error
    if (!isErrorLike(error)) return safeString(error)
    var name = typeof error.name === 'string' && error.name ? error.name : 'Error'
    var message = typeof error.message === 'string' ? error.message : ''
    var header = message ? name + ': ' + message : name
    var stack = typeof error.stack === 'string' ? error.stack : ''
    var text = header
    if (stack) text = stack.indexOf(header) !== -1 ? stack : header + '\n' + stack
    if (error.cause !== undefined) {
      try { text += '\nCaused by: ' + errorText(error.cause) } catch (ignored) {}
    }
    return text
  }

  function safeString(value) {
    if (typeof value === 'string') return value
    if (value == null) return String(value)
    if (isErrorLike(value)) return errorText(value)
    try {
      var json = JSON.stringify(value)
      return json === undefined ? String(value) : json
    } catch (error) {
      return String(value)
    }
  }

  function formatArg(arg) {
    if (typeof arg === 'string') return arg
    if (typeof arg === 'symbol') return arg.toString()
    if (isErrorLike(arg)) return errorText(arg)
    return safeString(arg)
  }

  function formatError(error) {
    if (isErrorLike(error)) return errorText(error)
    return safeString(error)
  }

  // DSH aborts in-flight fetches when a panel unmounts or the user switches
  // files/sessions. Rejecting an aborted fetch with AbortError is expected, not
  // a network failure, so do not turn the overlay red for it.
  function isAbortError(error) {
    if (!error) return false
    if (error.name === 'AbortError' || error.code === 20) return true
    try { return String(error).indexOf('AbortError') !== -1 } catch (ignored) { return false }
  }

  // DSH releases a sidebar session reference when the session view is
  // disposed. If the user switches away while a slow session is still opening,
  // readiness rejects with that release error and DSH logs it as
  // "Sidebar Session opening failed". It is a benign race in the sidebar view,
  // not an actual page failure. Keep logging it to console, but do not flag the
  // debug overlay for it; real open failures still carry their original error.
  function isBenignSidebarRelease(args) {
    if (!args || args.length < 2) return false
    var label = args[0]
    if (typeof label !== 'string' || label.indexOf('Sidebar Session opening failed:') !== 0) return false
    var error = args[1]
    if (!error || typeof error !== 'object') return false
    var message = typeof error.message === 'string' ? error.message : ''
    if (!message) {
      try { message = String(error) } catch (ignored) {}
    }
    return /(?:^|:\s*)Session reference ".*" is released$/.test(message)
  }

  function record(kind, text) {
    try {
      var message = redactTokens(String(text == null ? 'Unknown error' : text)).slice(0, 12000)
      var now = Date.now()
      if (seen[message] && now - seen[message] < 1200) return
      seen[message] = now
      errors.push({ kind: kind, text: message, time: new Date().toISOString() })
      if (errors.length > MAX_ENTRIES) errors.shift()
      render()
    } catch (error) {
      // Never let the overlay break the page.
    }
  }

  // JS errors, including cross-origin resource load failures via capture.
  window.addEventListener('error', function (event) {
    try {
      var target = event && event.target
      if (target && target !== window && target.tagName) {
        var src = target.src || target.href || ''
        record('resource', 'Failed to load <' + String(target.tagName).toLowerCase() + '>: ' + src)
        return
      }
      var error = event && event.error
      var text = error ? formatError(error) : ((event && event.message) || 'Unknown error')
      if (event && event.filename) {
        text += '\n  at ' + event.filename + ':' + event.lineno + ':' + event.colno
      }
      record('error', text)
    } catch (ignored) {}
  }, true)

  window.addEventListener('unhandledrejection', function (event) {
    try {
      var reason = event && event.reason
      record('unhandledrejection', reason ? formatError(reason) : 'Unhandled promise rejection')
    } catch (ignored) {}
  })

  if (window.console && typeof window.console.error === 'function' && !window.console.error.__dshLegacyWrapped) {
    try {
      var originalConsoleError = window.console.error
      var wrappedConsoleError = function () {
        try {
          var args = Array.prototype.slice.call(arguments)
          if (isBenignSidebarRelease(args)) suppressed += 1
          else record('console.error', args.map(formatArg).join(' '))
        } catch (ignored) {}
        return originalConsoleError.apply(window.console, arguments)
      }
      wrappedConsoleError.__dshLegacyWrapped = true
      window.console.error = wrappedConsoleError
    } catch (ignored) {}
  }

  if (typeof window.fetch === 'function' && !window.fetch.__dshLegacyWrapped) {
    try {
      var originalFetch = window.fetch
      var wrappedFetch = function (input) {
        var promise
        var url = typeof input === 'string' ? input : (input && input.url) || ''
        try {
          promise = originalFetch.apply(this, arguments)
        } catch (error) {
          if (!isAbortError(error)) record('fetch', 'fetch threw for ' + redactTokens(url) + ': ' + formatError(error))
          throw error
        }
        if (promise && typeof promise.then === 'function') {
          promise.then(null, function (error) {
            if (!isAbortError(error)) record('fetch', 'fetch failed for ' + redactTokens(url) + ': ' + formatError(error))
          })
        }
        return promise
      }
      wrappedFetch.__dshLegacyWrapped = true
      window.fetch = wrappedFetch
    } catch (ignored) {}
  }

  if (typeof window.WebSocket === 'function' && !window.WebSocket.__dshLegacyWrapped) {
    try {
      var NativeWebSocket = window.WebSocket
      var WrappedWebSocket = function (url, protocols) {
        var socket = protocols === undefined ? new NativeWebSocket(url) : new NativeWebSocket(url, protocols)
        try {
          socket.addEventListener('error', function () {
            record('websocket', 'WebSocket error: ' + redactTokens(String(url)))
          })
          socket.addEventListener('close', function (event) {
            if (event && event.code !== 1000) {
              record('websocket', 'WebSocket closed code=' + event.code + ' reason=' + (event.reason || '') + ' url=' + redactTokens(String(url)))
            }
          })
        } catch (ignored) {}
        return socket
      }
      WrappedWebSocket.prototype = NativeWebSocket.prototype
      var constants = ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED']
      for (var c = 0; c < constants.length; c++) {
        try { WrappedWebSocket[constants[c]] = NativeWebSocket[constants[c]] } catch (ignored) {}
      }
      WrappedWebSocket.__dshLegacyWrapped = true
      window.WebSocket = WrappedWebSocket
    } catch (ignored) {}
  }

  function buildReport() {
    var lines = []
    lines.push('DSH Legacy debug report')
    lines.push('time: ' + new Date().toISOString())
    lines.push('url: ' + redactTokens(location.href))
    lines.push('userAgent: ' + navigator.userAgent)
    lines.push('dshVersion: ' + (config && config.version ? config.version : 'unknown'))
    lines.push('buildId: ' + (config && config.buildId ? config.buildId : 'unknown'))
    lines.push('scriptId: ' + (config && config.scriptId ? config.scriptId : 'unknown'))
    lines.push('errors: ' + errors.length)
    if (suppressed > 0) lines.push('suppressed: ' + suppressed + ' benign sidebar session release race(s)')
    lines.push('viewport: ' + (window.__DSH_LEGACY_VIEWPORT_INSTALLED__ ? 'installed' : 'missing'))
    try {
      var viewportState = window.__DSH_LEGACY_VIEWPORT_STATE__
      if (viewportState) lines.push('viewportState: ' + JSON.stringify(viewportState))
    } catch (ignored) {}
    for (var i = 0; i < errors.length; i++) {
      lines.push('')
      lines.push('[' + errors[i].time + '] [' + errors[i].kind + ']')
      lines.push(errors[i].text)
    }
    return lines.join('\n')
  }

  function copyText(text) {
    function copied() {
      setStatus('Copied. Ready to paste.')
      return true
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        var result = navigator.clipboard.writeText(text)
        if (result && typeof result.then === 'function') {
          return result.then(copied, function () {
            return fallbackCopy(text)
          })
        }
      } catch (error) { /* fall through to the legacy copy path */ }
    }
    return Promise.resolve(fallbackCopy(text))
  }

  function fallbackCopy(text) {
    try {
      var area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.top = '0'
      area.style.left = '0'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.focus()
      area.select()
      area.setSelectionRange(0, text.length)
      var ok = document.execCommand('copy')
      document.body.removeChild(area)
      setStatus(ok ? 'Copied. Ready to paste.' : 'Copy failed. Expand and select the text manually.')
      return ok
    } catch (error) {
      setStatus('Copy failed: ' + safeString(error))
      return false
    }
  }

  function clearErrors() {
    errors = []
    seen = {}
    suppressed = 0
    setStatus('Cleared')
    render()
  }

  function setStatus(text) {
    if (statusEl) {
      statusEl.textContent = text || ''
      if (text) {
        setTimeout(function () {
          if (statusEl && statusEl.textContent === text) statusEl.textContent = ''
        }, 4000)
      }
    }
  }

  function ensureUi() {
    if (host || !document.documentElement) return
    host = document.createElement('div')
    host.id = 'dsh-legacy-debug-host'
    host.style.cssText = 'position:fixed;right:8px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:2147483647;'
    shadow = typeof host.attachShadow === 'function' ? host.attachShadow({ mode: 'open' }) : host

    var style = document.createElement('style')
    style.textContent =
      ':host{all:initial;--dbg-bg:#fff;--dbg-fg:#0f1115;--dbg-muted:#61666b;--dbg-border:rgba(0,0,0,.12);--dbg-card:#f6f7f9;--dbg-error:#dc2626;--dbg-success:#1f9d55;}' +
      '@media (prefers-color-scheme: dark){:host{--dbg-bg:#151517;--dbg-fg:#f9fafb;--dbg-muted:#adb2b8;--dbg-border:rgba(255,255,255,.14);--dbg-card:#202126;--dbg-error:#ff6b5e;--dbg-success:#46c37b;}}' +
      '.root{position:relative;display:flex;flex-direction:column;align-items:flex-end;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue","PingFang SC",sans-serif;font-size:12px;line-height:1.45;color:var(--dsw-alias-label-primary,var(--dbg-fg));}' +
      '.toggle{position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:38px;height:38px;padding:0;border:1px solid var(--dsw-alias-border-l2,var(--dbg-border));border-radius:50%;background:var(--dsw-alias-bg-base,var(--dbg-bg));color:var(--dsw-alias-label-secondary,var(--dbg-muted));box-shadow:0 2px 8px rgba(0,0,0,.14);touch-action:none;-webkit-user-select:none;user-select:none;}' +
      '.toggle svg{display:block;width:18px;height:18px;pointer-events:none;}' +
      '.toggle.has-error{color:var(--dsw-alias-state-error-primary,var(--dbg-error));border-color:var(--dsw-alias-state-error-primary,var(--dbg-error));}' +
      '.count{position:absolute;top:-5px;right:-5px;min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;background:var(--dsw-alias-state-error-primary,var(--dbg-error));color:#fff;font-size:10px;font-weight:600;line-height:16px;text-align:center;}' +
      '.panel{position:absolute;right:0;bottom:calc(100% + 6px);display:flex;flex-direction:column;box-sizing:border-box;width:min(380px,calc(100vw - 16px));max-height:56vh;background:var(--dsw-alias-bg-base,var(--dbg-bg));border:1px solid var(--dsw-alias-border-l2,var(--dbg-border));border-radius:10px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,.18);}' +
      '.hidden{display:none !important;}' +
      '.head{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--dsw-alias-bg-module-platform,var(--dbg-card));border-bottom:1px solid var(--dsw-alias-border-l2,var(--dbg-border));touch-action:none;-webkit-user-select:none;user-select:none;}' +
      '.title{font-weight:600;}' +
      '.meta{padding:6px 10px;color:var(--dsw-alias-label-secondary,var(--dbg-muted));font-size:11px;word-break:break-all;}' +
      '.actions{display:flex;padding:0 10px 8px;}' +
      '.btn{border:1px solid var(--dsw-alias-border-l2,var(--dbg-border));border-radius:7px;padding:6px 9px;background:var(--dsw-alias-bg-module-platform,var(--dbg-card));color:var(--dsw-alias-label-primary,var(--dbg-fg));font-size:12px;margin-right:6px;}' +
      '.btn.primary{background:var(--dsw-alias-brand-primary,#2563eb);border-color:transparent;color:var(--dsw-alias-label-primary-foreground,#fff);}' +
      '.status{padding:0 10px 6px;color:var(--dsw-alias-state-success-primary,var(--dbg-success));font-size:11px;min-height:14px;}' +
      '.list{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 10px 10px;}' +
      '.entry{margin-top:6px;padding:6px 8px;border:1px solid var(--dsw-alias-border-l2,var(--dbg-border));border-radius:7px;background:var(--dsw-alias-bg-module-platform,var(--dbg-card));}' +
      '.kind{color:var(--dsw-alias-state-error-primary,var(--dbg-error));font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;}' +
      '.entry pre{margin:3px 0 0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:var(--dsw-alias-label-primary,var(--dbg-fg));-webkit-user-select:text;user-select:text;}' +
      '.empty{padding:2px 0 6px;color:var(--dsw-alias-label-secondary,var(--dbg-muted));}'
    shadow.appendChild(style)

    var wrap = document.createElement('div')
    wrap.className = 'root'
    wrap.innerHTML =
      '<div class="panel hidden">' +
      '  <div class="head" data-drag="1"><span class="title">Legacy Debug</span><button class="btn" data-act="close" type="button">Collapse</button></div>' +
      '  <div class="meta"></div>' +
      '  <div class="actions"><button class="btn primary" data-act="copy" type="button">Copy</button><button class="btn" data-act="clear" type="button">Clear</button></div>' +
      '  <div class="status"></div>' +
      '  <div class="list"></div>' +
      '</div>' +
      '<button class="toggle" data-act="toggle" data-drag="1" type="button" aria-label="Legacy debug">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="8" y="6" width="8" height="12" rx="4"></rect>' +
      '<path d="M12 6V3M8 9 5 7M16 9l3-2M8 14l-3 2M16 14l3 2M9 21l1-3M15 21l-1-3"></path>' +
      '</svg>' +
      '<span class="count hidden"></span>' +
      '</button>'
    shadow.appendChild(wrap)

    panel = shadow.querySelector('.panel')
    toggle = shadow.querySelector('.toggle')
    listEl = shadow.querySelector('.list')
    metaEl = shadow.querySelector('.meta')
    statusEl = shadow.querySelector('.status')
    countEl = shadow.querySelector('.count')

    shadow.addEventListener('click', function (event) {
      if (Date.now() < suppressClickUntil) {
        suppressClickUntil = 0
        return
      }
      var target = event.target
      while (target && target !== shadow) {
        if (target.getAttribute && target.getAttribute('data-act')) break
        target = target.parentNode
      }
      if (!target || !target.getAttribute) return
      var action = target.getAttribute('data-act')
      if (action === 'toggle') {
        open = !open
        render()
      } else if (action === 'close') {
        open = false
        render()
      } else if (action === 'copy') {
        copyText(buildReport()).then(function (copied) {
          if (!copied) return
          open = false
          render()
        }, function () { /* keep the panel open when copying fails */ })
      } else if (action === 'clear') {
        clearErrors()
      }
    })

    metaEl.textContent = 'DSH ' + (config && config.version ? config.version : '?') +
      ' · build ' + (config && config.buildId ? config.buildId : '?') +
      ' · ' + redactTokens(location.href)
    if (document.body) document.body.appendChild(host)
    else document.documentElement.appendChild(host)
    restorePosition()
    bindDrag()
  }

  function viewportSize() {
    return {
      width: window.innerWidth || (document.documentElement && document.documentElement.clientWidth) || 0,
      height: window.innerHeight || (document.documentElement && document.documentElement.clientHeight) || 0,
    }
  }

  function clampToViewport(left, top, width, height) {
    var viewport = viewportSize()
    return {
      left: Math.min(Math.max(0, left), Math.max(0, viewport.width - width)),
      top: Math.min(Math.max(0, top), Math.max(0, viewport.height - height)),
    }
  }

  // The panel is absolutely anchored to the toggle's right edge, so opening it
  // always expands leftward while the icon stays put. Near the left edge, shrink
  // the panel to the available width instead of moving the icon off its place.
  function fitPanelToViewport() {
    if (!panel || !host) return
    var viewport = viewportSize()
    var desired = Math.min(380, Math.max(0, viewport.width - 16))
    if (desired <= 0) return
    var rect = host.getBoundingClientRect()
    var rightEdge = rect.right
    var width = Math.min(Math.floor(desired), Math.max(0, Math.floor(rightEdge - 8)))
    panel.style.width = width + 'px'
  }

  function restorePosition() {
    try {
      var raw = window.localStorage.getItem(DRAG_KEY)
      if (!raw) return
      var saved = JSON.parse(raw)
      if (!saved || typeof saved.left !== 'number' || typeof saved.top !== 'number') return
      if (!isFinite(saved.left) || !isFinite(saved.top)) return
      var rect = host.getBoundingClientRect()
      var clamped = clampToViewport(saved.left, saved.top, rect.width, rect.height)
      host.style.left = clamped.left + 'px'
      host.style.top = clamped.top + 'px'
      host.style.right = 'auto'
      host.style.bottom = 'auto'
    } catch (error) {
      // localStorage can be unavailable in private browsing; keep the default corner.
    }
  }

  function savePosition(left, top) {
    try {
      window.localStorage.setItem(DRAG_KEY, JSON.stringify({ left: Math.round(left), top: Math.round(top) }))
    } catch (error) {
      // ignore persistence failures
    }
  }

  function findDragHandle(node) {
    while (node && node !== shadow) {
      if (node.getAttribute) {
        if (node.getAttribute('data-drag') !== null) return node
        if (node.getAttribute('data-act')) return null
      }
      node = node.parentNode
    }
    return null
  }

  function onPointerMove(event) {
    if (!drag) return
    if (event.pointerId !== undefined && drag.pointerId !== undefined && event.pointerId !== drag.pointerId) return
    var dx = event.clientX - drag.startX
    var dy = event.clientY - drag.startY
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true
    if (!drag.moved) return
    if (event.cancelable) event.preventDefault()
    var clamped = clampToViewport(drag.startLeft + dx, drag.startTop + dy, drag.width, drag.height)
    host.style.left = clamped.left + 'px'
    host.style.top = clamped.top + 'px'
    host.style.right = 'auto'
    host.style.bottom = 'auto'
  }

  function onPointerUp(event) {
    if (!drag) return
    if (event.pointerId !== undefined && drag.pointerId !== undefined && event.pointerId !== drag.pointerId) return
    var moved = drag.moved
    drag = null
    try {
      window.removeEventListener('pointermove', onPointerMove, true)
      window.removeEventListener('pointerup', onPointerUp, true)
      window.removeEventListener('pointercancel', onPointerUp, true)
    } catch (error) { /* ignore */ }
    if (moved) {
      suppressClickUntil = Date.now() + 400
      if (open) fitPanelToViewport()
      var finalRect = host.getBoundingClientRect()
      savePosition(finalRect.left, finalRect.top)
    }
  }

  function onPointerDown(event) {
    if (event.button !== undefined && event.pointerType === 'mouse' && event.button !== 0) return
    var handle = findDragHandle(event.target)
    if (!handle) return
    var rect = host.getBoundingClientRect()
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: rect.left,
      startTop: rect.top,
      width: rect.width,
      height: rect.height,
      moved: false,
    }
    try {
      window.addEventListener('pointermove', onPointerMove, true)
      window.addEventListener('pointerup', onPointerUp, true)
      window.addEventListener('pointercancel', onPointerUp, true)
    } catch (error) { /* ignore */ }
  }

  function bindDrag() {
    try {
      shadow.addEventListener('pointerdown', onPointerDown, false)
    } catch (error) {
      // Older browsers without pointer events keep the fixed corner position.
    }
    try {
      window.addEventListener('resize', function () {
        if (!host || !host.style.left || host.style.left === 'auto') return
        var rect = host.getBoundingClientRect()
        var clamped = clampToViewport(rect.left, rect.top, rect.width, rect.height)
        host.style.left = clamped.left + 'px'
        host.style.top = clamped.top + 'px'
        if (open) fitPanelToViewport()
      })
      window.addEventListener('orientationchange', function () {
        if (!host || !host.style.left || host.style.left === 'auto') return
        var rect = host.getBoundingClientRect()
        var clamped = clampToViewport(rect.left, rect.top, rect.width, rect.height)
        host.style.left = clamped.left + 'px'
        host.style.top = clamped.top + 'px'
        if (open) fitPanelToViewport()
      })
    } catch (error) { /* ignore */ }
  }

  function render() {
    if (!host) ensureUi()
    if (!host) return
    toggle.className = 'toggle' + (errors.length > 0 ? ' has-error' : '')
    if (errors.length > 0) {
      countEl.className = 'count'
      countEl.textContent = String(errors.length)
      toggle.setAttribute('aria-label', 'Legacy debug, ' + errors.length + (errors.length === 1 ? ' error' : ' errors'))
    } else {
      countEl.className = 'count hidden'
      countEl.textContent = ''
      toggle.setAttribute('aria-label', 'Legacy debug')
    }
    panel.className = 'panel' + (open ? '' : ' hidden')
    if (open) fitPanelToViewport()
    listEl.textContent = ''
    if (errors.length === 0) {
      var empty = document.createElement('div')
      empty.className = 'empty'
      empty.textContent = 'No errors. JavaScript errors, unhandled rejections, failed resource loads, fetch failures, and WebSocket issues will appear here.'
      listEl.appendChild(empty)
    } else {
      for (var i = errors.length - 1; i >= 0; i--) {
        var entry = document.createElement('div')
        entry.className = 'entry'
        var kind = document.createElement('div')
        kind.className = 'kind'
        kind.textContent = errors[i].time + ' · ' + errors[i].kind
        var pre = document.createElement('pre')
        pre.textContent = errors[i].text
        entry.appendChild(kind)
        entry.appendChild(pre)
        listEl.appendChild(entry)
      }
    }
  }

  // Create the panel after the document exists; errors recorded earlier remain.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      ensureUi()
      render()
    }, { once: true })
  } else {
    ensureUi()
    render()
  }

  // Expose a tiny API for manual report copying or clearing from the console.
  window.__DSH_LEGACY_DEBUG__ = {
    report: buildReport,
    copy: function () { return copyText(buildReport()) },
    clear: clearErrors,
    errors: function () { return errors.slice() },
  }
}

export function legacyDebugOverlayScript(config) {
  return '(' + installLegacyDebug.toString() + ')(' + JSON.stringify(config || {}) + ');'
}
