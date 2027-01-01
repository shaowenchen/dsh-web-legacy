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
  var rootEl = null
  var shadow = null
  var panel = null
  var toggle = null
  var listEl = null
  var metaEl = null
  var statusEl = null
  var countEl = null
  var pinEl = null
  var open = false
  var suppressed = 0
  var drag = null
  var suppressClickUntil = 0
  var DRAG_KEY = 'dsh-legacy-debug-position-v1'
  var PIN_KEY = 'dsh-legacy-debug-pinned-v1'
  var AUTO_MINIMIZE_MS = 10000
  var pinned = readPinned()
  var autoTimer = null

  function redactTokens(text) {
    return String(text == null ? '' : text).replace(/([?&]token=)[^&#\s]*/g, '$1<redacted>')
  }

  function appendInfoRow(container, label, value, tag, extraClass) {
    var row = document.createElement('div')
    row.className = 'info-row'
    var labelEl = document.createElement('span')
    labelEl.className = 'info-label'
    labelEl.textContent = label
    var valueEl = document.createElement(tag || 'span')
    valueEl.className = 'info-value' + (extraClass ? ' ' + extraClass : '')
    valueEl.textContent = value
    row.appendChild(labelEl)
    row.appendChild(valueEl)
    container.appendChild(row)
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
              if (event.code === 1006 && (document.hidden || (typeof navigator !== 'undefined' && navigator.onLine === false))) return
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
    host.style.cssText = 'position:fixed;z-index:2147483647;'
    shadow = typeof host.attachShadow === 'function' ? host.attachShadow({ mode: 'open' }) : host

    var style = document.createElement('style')
    style.textContent =
      ':host{all:initial;position:fixed;z-index:2147483647;right:16px;bottom:68px;}' +
      '@media (max-width:600px){:host{right:max(8px,env(safe-area-inset-right));bottom:calc(max(12px,env(safe-area-inset-bottom)) + 52px);}}' +
      '.root{display:flex;justify-content:flex-end;align-items:flex-end;font-family:var(--dsw-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif);font-size:13px;line-height:1.45;color:var(--dsw-alias-label-primary,#1a1a1a);}' +
      '.toggle{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:40px;height:40px;padding:0 10px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2,#d0d0d0);border-radius:999px;background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 8px 24px rgba(0,0,0,.2);color:var(--dsw-alias-brand-primary,#4d6bfe);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;transition:transform .12s ease,box-shadow .12s ease;}' +
      '.toggle:hover{transform:translateY(-1px);box-shadow:0 10px 28px rgba(0,0,0,.24);}' +
      '.toggle:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px;}' +
      '.toggle svg{display:block;width:19px;height:19px;pointer-events:none;}' +
      '.toggle.has-error{border-color:rgba(229,72,77,.6);}' +
      '.toggle.has-error svg{color:var(--dsw-alias-state-error-primary,#e5484d);}' +
      '.count{font-size:12.5px;font-weight:650;line-height:1;font-variant-numeric:tabular-nums;color:var(--dsw-alias-brand-primary,#4d6bfe);}' +
      '.count[data-empty="true"]{color:var(--dsw-alias-label-tertiary,#8a8a8a);}' +
      '.toggle.has-error .count{color:var(--dsw-alias-state-error-primary,#e5484d);}' +
      '.panel{position:absolute;right:0;bottom:calc(100% + 8px);display:flex;flex-direction:column;box-sizing:border-box;width:min(340px,calc(100vw - 24px));max-height:56vh;background:var(--dsw-alias-bg-layer-1,#fff);border:1px solid var(--dsw-alias-border-l2,#d0d0d0);border-radius:14px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,.16);color:var(--dsw-alias-label-primary,#1a1a1a);}' +
      '.panel *{box-sizing:border-box;}' +
      '.hidden{display:none !important;}' +
      '.head{display:flex;align-items:center;gap:8px;flex:none;padding:9px 12px;border-bottom:1px solid var(--dsw-alias-border-l1,#e6e6e6);background:var(--dsw-alias-bg-layer-2,#f5f6f7);cursor:grab;user-select:none;touch-action:none;-webkit-user-select:none;}' +
      '.root.dragging .head{cursor:grabbing;}' +
      '.root.dragging .toggle{cursor:grabbing;}' +
      '.title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:12.5px;font-weight:650;white-space:nowrap;}' +
      '.icon{flex:none;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:1px solid var(--dsw-alias-border-l1,#e2e2e2);border-radius:6px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-tertiary,#8a8a8a);font:inherit;font-size:14px;line-height:1;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease;}' +
      '.icon:hover{border-color:var(--dsw-alias-label-tertiary,#8a8a8a);background:var(--dsw-alias-bg-layer-2,#f5f5f5);color:var(--dsw-alias-label-primary,#1a1a1a);}' +
      '.icon:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px;}' +
      '.icon svg{display:block;width:13px;height:13px;pointer-events:none;}' +
      '.icon[data-active="true"]{border-color:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary,#4d6bfe));background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary,#4d6bfe));color:var(--dsw-alias-label-primary-foreground,#fff);}' +
      '.icon[data-active="true"]:hover{border-color:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#4d6bfe));background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#4d6bfe));color:var(--dsw-alias-label-primary-foreground,#fff);}' +
      '.meta{display:flex;flex-direction:column;gap:3px;padding:8px 12px 0;color:var(--dsw-alias-label-secondary,#6b6b6b);font-size:11px;line-height:1.45;}' +
      '.info-row{display:grid;grid-template-columns:56px minmax(0,1fr);gap:6px;align-items:start;}' +
      '.info-label{color:var(--dsw-alias-label-tertiary,#8a8a8a);}' +
      '.info-value{min-width:0;word-break:break-all;color:var(--dsw-alias-label-secondary,#6b6b6b);}' +
      '.actions{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:8px 12px 0;}' +
      '.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:26px;padding:0 9px;border:1px solid var(--dsw-alias-border-l1,#e2e2e2);border-radius:8px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary,#555);font:inherit;font-size:11.5px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background .15s ease,border-color .15s ease,color .15s ease;}' +
      '.btn:hover{background:var(--dsw-alias-bg-layer-2,#f5f5f5);color:var(--dsw-alias-label-primary,#1a1a1a);border-color:var(--dsw-alias-border-l2,#d0d0d0);}' +
      '.btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4d6bfe);outline-offset:2px;}' +
      '.btn.primary{border-color:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary,#4d6bfe));background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary,#4d6bfe));color:var(--dsw-alias-label-primary-foreground,#fff);}' +
      '.btn.primary:hover{background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-brand-primary,#4d6bfe));color:var(--dsw-alias-label-primary-foreground,#fff);}' +
      '.status{padding:6px 12px 0;color:var(--dsw-alias-state-success-primary,#2fb344);font-size:11px;min-height:14px;word-break:break-word;}' +
      '.status:empty{display:none;}' +
      '.list{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:8px 12px 12px;}' +
      '.entry{padding:8px 9px;border:1px solid var(--dsw-alias-border-l1,#e6e6e6);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);}' +
      '.entry .info-row + .info-row{margin-top:3px;}' +
      '.entry .info-value{color:var(--dsw-alias-label-primary,#1a1a1a);}' +
      '.entry .info-value pre{margin:0;}' +
      '.entry pre.info-value{margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:var(--dsw-alias-label-primary,#1a1a1a);-webkit-user-select:text;user-select:text;}' +
      '.empty{padding:8px 2px;text-align:center;font-size:12px;color:var(--dsw-alias-label-tertiary,#8a8a8a);word-break:break-word;}' +
      '@media (max-width:1024px){' +
      '.icon{width:40px;height:40px;border-radius:10px;font-size:16px;}' +
      '.head{gap:6px;padding:8px 12px;}' +
      '.actions{gap:8px;padding:8px 12px 0;}' +
      '.btn{height:40px;padding:0 14px;font-size:12px;border-radius:9px;}' +
      '}' +
      '@media (max-width:600px){' +
      '.toggle{gap:0;width:40px;min-width:40px;height:40px;padding:0;border-radius:50%;}' +
      '.toggle svg{width:19px;height:19px;}' +
      '.count{position:absolute;top:-4px;right:-4px;display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 4px;box-sizing:content-box;border:2px solid var(--dsw-alias-bg-layer-1,#fff);border-radius:999px;background:var(--dsw-alias-state-error-primary,#e5484d);color:#fff;font-size:10px;line-height:1;}' +
      '.toggle.has-error .count{color:#fff;}' +
      '.count[data-empty="true"]{display:none;}' +
      '.panel{width:min(340px,calc(100vw - 16px));max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right));max-height:calc(100vh - 120px);max-height:calc(100dvh - 120px - env(safe-area-inset-top) - env(safe-area-inset-bottom));border-radius:12px;font-size:12px;}' +
      '.head{gap:6px;padding:8px 9px;}' +
      '.title{font-size:11.5px;}' +
      '.icon{width:40px;height:40px;border-radius:10px;font-size:16px;}' +
      '.meta{padding:6px 9px 0;font-size:10.5px;}' +
      '.actions{gap:8px;padding:8px 9px 0;}' +
      '.btn{height:40px;padding:0 14px;font-size:12px;border-radius:9px;}' +
      '.info-row{grid-template-columns:52px minmax(0,1fr);gap:5px;}' +
      '.status{padding:6px 9px 0;font-size:10.5px;}' +
      '.list{gap:6px;padding:6px 9px 9px;}' +
      '.entry{padding:8px 9px;border-radius:8px;}' +
      '.empty{font-size:11px;}' +
      '}'
    shadow.appendChild(style)

    var wrap = document.createElement('div')
    wrap.className = 'root'
    rootEl = wrap
    wrap.innerHTML =
      '<div class="panel hidden">' +
      '  <div class="head" data-drag="1" title="Legacy Debug"><span class="title">Debug</span>' +
      '<button class="icon pin" data-act="pin" type="button" role="checkbox" aria-checked="false" data-active="false" title="Pin open" aria-label="Pin open">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"></path><path d="M5 17h14"></path><path d="M7 14l1-6-2-2h12l-2 2 1 6H7Z"></path></svg>' +
      '</button>' +
      '<button class="icon" data-act="close" type="button" title="Collapse" aria-label="Collapse">−</button></div>' +
      '  <div class="meta"></div>' +
      '  <div class="actions"><button class="btn primary" data-act="copy" type="button" title="Copy debug report">Copy</button><button class="btn" data-act="clear" type="button" title="Clear recorded errors">Clear</button></div>' +
      '  <div class="status"></div>' +
      '  <div class="list"></div>' +
      '</div>' +
      '<button class="toggle" data-act="toggle" data-drag="1" type="button" aria-label="Legacy debug" title="Legacy debug">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="8" y="6" width="8" height="12" rx="4"></rect>' +
      '<path d="M12 6V3M8 9 5 7M16 9l3-2M8 14l-3 2M16 14l3 2M9 21l1-3M15 21l-1-3"></path>' +
      '</svg>' +
      '<span class="count" data-empty="true">0</span>' +
      '</button>'
    shadow.appendChild(wrap)

    panel = shadow.querySelector('.panel')
    toggle = shadow.querySelector('.toggle')
    listEl = shadow.querySelector('.list')
    metaEl = shadow.querySelector('.meta')
    statusEl = shadow.querySelector('.status')
    countEl = shadow.querySelector('.count')
    pinEl = shadow.querySelector('.pin')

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
        if (open) scheduleAutoMinimize()
        else clearAutoMinimize()
        render()
      } else if (action === 'close') {
        open = false
        clearAutoMinimize()
        render()
      } else if (action === 'pin') {
        pinned = !pinned
        savePinned(pinned)
        if (open) {
          if (pinned) clearAutoMinimize()
          else scheduleAutoMinimize()
        }
        render()
      } else if (action === 'copy') {
        copyText(buildReport()).then(function (copied) {
          if (!copied) return
          open = false
          clearAutoMinimize()
          render()
        }, function () { /* keep the panel open when copying fails */ })
      } else if (action === 'clear') {
        clearErrors()
      }
    })

    metaEl.textContent = ''
    appendInfoRow(metaEl, 'DSH', config && config.version ? config.version : '?')
    appendInfoRow(metaEl, 'Build', config && config.buildId ? config.buildId : '?')
    appendInfoRow(metaEl, 'Script', config && config.scriptId ? config.scriptId : '?')
    appendInfoRow(metaEl, 'URL', redactTokens(location.href))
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
    var mobile = viewport.width <= 600
    var desired = Math.min(340, Math.max(0, viewport.width - (mobile ? 16 : 24)))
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

  function readPinned() {
    try {
      return window.localStorage.getItem(PIN_KEY) === '1'
    } catch (error) {
      return false
    }
  }

  function savePinned(value) {
    try {
      window.localStorage.setItem(PIN_KEY, value ? '1' : '0')
    } catch (error) {
      // ignore persistence failures
    }
  }

  function clearAutoMinimize() {
    if (autoTimer) {
      clearTimeout(autoTimer)
      autoTimer = null
    }
  }

  function scheduleAutoMinimize() {
    clearAutoMinimize()
    if (!open || pinned) return
    autoTimer = setTimeout(function () {
      autoTimer = null
      if (!open || pinned) return
      open = false
      render()
    }, AUTO_MINIMIZE_MS)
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
    if (rootEl) rootEl.className = 'root'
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
    if (rootEl) rootEl.className = 'root dragging'
  }

  function bindDrag() {
    try {
      shadow.addEventListener('pointerdown', onPointerDown, false)
    } catch (error) {
      // Older browsers without pointer events keep the fixed corner position.
    }
    try {
      window.addEventListener('resize', function () {
        if (!host) return
        if (host.style.left && host.style.left !== 'auto') {
          var rect = host.getBoundingClientRect()
          var clamped = clampToViewport(rect.left, rect.top, rect.width, rect.height)
          host.style.left = clamped.left + 'px'
          host.style.top = clamped.top + 'px'
        }
        if (open) fitPanelToViewport()
      })
      window.addEventListener('orientationchange', function () {
        if (!host) return
        if (host.style.left && host.style.left !== 'auto') {
          var rect = host.getBoundingClientRect()
          var clamped = clampToViewport(rect.left, rect.top, rect.width, rect.height)
          host.style.left = clamped.left + 'px'
          host.style.top = clamped.top + 'px'
        }
        if (open) fitPanelToViewport()
      })
    } catch (error) { /* ignore */ }
  }

  function render() {
    if (!host) ensureUi()
    if (!host) return
    if (pinEl) {
      pinEl.setAttribute('aria-checked', pinned ? 'true' : 'false')
      pinEl.setAttribute('data-active', pinned ? 'true' : 'false')
      pinEl.setAttribute('title', pinned
        ? 'Pin open (on): the panel stays expanded'
        : 'Pin open (off): the panel minimizes after 10 seconds')
    }
    toggle.className = 'toggle' + (errors.length > 0 ? ' has-error' : '')
    countEl.setAttribute('data-empty', String(errors.length === 0))
    countEl.textContent = String(errors.length)
    if (errors.length > 0) {
      var errorLabel = 'Legacy debug, ' + errors.length + (errors.length === 1 ? ' error' : ' errors')
      toggle.setAttribute('aria-label', errorLabel)
      toggle.setAttribute('title', errorLabel)
    } else {
      toggle.setAttribute('aria-label', 'Legacy debug')
      toggle.setAttribute('title', 'Legacy debug')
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
        appendInfoRow(entry, 'Time', errors[i].time)
        appendInfoRow(entry, 'Type', errors[i].kind)
        appendInfoRow(entry, 'Message', errors[i].text, 'pre')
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
