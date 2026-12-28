// Safari 14 / iPadOS keyboard viewport adapter.
//
// DSH's shell is a full-height app (html, body, #root { height: 100% } and
// .frame { height: 100% }). On iOS/iPadOS Safari the on-screen keyboard can
// shrink only the visual viewport while leaving the layout viewport full
// height, and Safari pans the visual viewport to reveal the focused field. The
// composer then stays at the bottom of the layout viewport and ends up behind
// the keyboard.
//
// Primary path: while a software keyboard overlays the layout viewport, pin
// #root to the visible area (top = visualViewport.offsetTop, height =
// visualViewport.height). When the keyboard closes, remove the pin and let the
// normal 100% layout take over again. Do not touch html/body height or call
// window.scrollTo: Safari's own pan is what offsetTop describes.
//
// Fallback path (iOS 14 and older): some iPadOS 14 Safari releases do not
// update visualViewport.height or innerHeight while the keyboard is open. After
// an editable has been focused for a short delay without a detected viewport
// shrink, shrink #root by a conservative keyboard height so the focused input
// still moves above the keyboard. It is removed as soon as the editable loses
// focus.
//
// The Host injects this as an inline classic script in <head>, before the shell
// bundles load, so keep it ES5-compatible (Safari 14).
function installLegacyViewport() {
  if (window.__DSH_LEGACY_VIEWPORT_INSTALLED__) return
  window.__DSH_LEGACY_VIEWPORT_INSTALLED__ = true

  var nav = window.navigator || {}
  var ua = nav.userAgent || ''
  var iOS = /iPad|iPhone|iPod/.test(ua) ||
    (nav.platform === 'MacIntel' && typeof nav.maxTouchPoints === 'number' && nav.maxTouchPoints > 1)
  if (!iOS) return

  var KEYBOARD_THRESHOLD = 150
  var FALLBACK_DELAY = 300
  var OS_MATCH = /OS (\d+)[_.]/.exec(ua)
  var ALLOW_FALLBACK = !OS_MATCH || Number(OS_MATCH[1]) <= 14

  var style = document.createElement('style')
  style.id = 'dsh-legacy-viewport-style'
  style.textContent =
    'html[data-dsh-legacy-keyboard],html[data-dsh-legacy-keyboard] body{overflow:hidden;}' +
    'html[data-dsh-legacy-keyboard] #root{position:fixed;left:0;right:0;top:var(--dsh-legacy-keyboard-top,0px);height:var(--dsh-legacy-keyboard-height,100%);}' +
    'html[data-dsh-legacy-keyboard-fallback],html[data-dsh-legacy-keyboard-fallback] body{overflow:hidden;}' +
    'html[data-dsh-legacy-keyboard-fallback] #root{position:fixed;left:0;right:0;top:0;height:var(--dsh-legacy-fallback-height,100%);}'

  function appendStyle() {
    var target = document.head || document.documentElement
    if (target && !style.parentNode) target.appendChild(style)
  }
  if (document.head || document.documentElement) appendStyle()
  else document.addEventListener('DOMContentLoaded', appendStyle, { once: true })

  var state = {
    installed: true,
    iOS: true,
    keyboard: false,
    keyboardSeen: false,
    keyboardIgnored: false,
    fallback: false,
    fallbackSeen: false,
    fallbackHeight: 0,
    estimatedKeyboard: 0,
    baselineHeight: 0,
    editableFocused: false,
    layoutHeight: 0,
    visualHeight: 0,
    offsetTop: 0,
    scale: 1,
    innerHeight: 0,
    rootHeight: 0,
    rootTop: 0,
    active: '',
    minVisualHeight: null,
    minInnerHeight: null,
    maxOffsetTop: 0,
    minSnapshot: null,
    updatedAt: 0,
  }
  window.__DSH_LEGACY_VIEWPORT_STATE__ = state

  function editableHost(el) {
    if (!el) return null
    var node = el
    var tag = String(node.tagName || '').toLowerCase()
    var editable = !!node.isContentEditable ||
      tag === 'input' || tag === 'textarea' || (tag === 'select' && node.multiple === true)
    if (!editable) return null
    if (node.isContentEditable) {
      while (node.parentElement && node.parentElement.isContentEditable) node = node.parentElement
    }
    return node
  }

  function isEditable(el) {
    return editableHost(el) !== null
  }

  function activeInfo() {
    var el = document.activeElement
    if (!el) return ''
    var tag = String(el.tagName || '').toLowerCase()
    var editable = isEditable(el)
    var rect = null
    try { rect = el.getBoundingClientRect() } catch (error) { /* ignore */ }
    return tag + (editable ? ':editable' : '') +
      (rect ? ' top=' + Math.round(rect.top) + ' bottom=' + Math.round(rect.bottom) : '')
  }

  var pinned = ''
  var fallbackPinned = ''
  var pollTimer = null
  var scheduled = 0
  var settleTimers = []
  var baselineHeight = 0
  var editableFocus = false
  var focusedEditable = null
  var focusStartedAt = 0
  var wasKeyboard = false
  var fallbackSuppressed = false
  var keyboardIgnored = false
  var focusLostSince = 0

  function clearPrimary(rootEl) {
    if (!pinned) return
    pinned = ''
    rootEl.removeAttribute('data-dsh-legacy-keyboard')
    rootEl.style.removeProperty('--dsh-legacy-keyboard-height')
    rootEl.style.removeProperty('--dsh-legacy-keyboard-top')
  }

  function clearFallback(rootEl) {
    if (!fallbackPinned) return
    fallbackPinned = ''
    rootEl.removeAttribute('data-dsh-legacy-keyboard-fallback')
    rootEl.style.removeProperty('--dsh-legacy-fallback-height')
  }

  // A keyboard dismissal on iPadOS 14 does not always fire a resize/scroll
  // event. While the app is pinned, poll cheaply so the layout still restores
  // as soon as the visible height returns.
  function ensurePolling() {
    if (pollTimer !== null) return
    pollTimer = setInterval(function () {
      if (!pinned && !fallbackPinned) {
        clearInterval(pollTimer)
        pollTimer = null
        return
      }
      measureAndApply()
    }, 250)
  }

  function stopPollingIfIdle() {
    if (!pinned && !fallbackPinned && pollTimer !== null) {
      clearInterval(pollTimer)
      pollTimer = null
    }
  }

  function measureAndApply() {
    var vv = window.visualViewport
    var layoutHeight = document.documentElement.clientHeight || window.innerHeight || 0
    var visualHeight = 0
    var offsetTop = 0
    var scale = 1
    if (vv) {
      if (typeof vv.height === 'number' && vv.height > 0) visualHeight = Math.round(vv.height)
      if (typeof vv.offsetTop === 'number') offsetTop = Math.max(0, Math.round(vv.offsetTop))
      if (typeof vv.scale === 'number' && vv.scale > 0) scale = vv.scale
    }
    var innerHeight = window.innerHeight || 0
    // Prefer visualViewport.height. Mixing it with window.innerHeight here can
    // keep the app pinned when only one of the two metrics has recovered after
    // the keyboard closes.
    var height = visualHeight > 0 ? visualHeight : Math.round(innerHeight)

    // document.activeElement is authoritative. A focusin-only flag can stay
    // stale when iPadOS hides the keyboard and the editor loses focus without
    // delivering a usable focusout event; polling must then be able to clear
    // the fallback.
    var activeEl = document.activeElement
    var editableFocused = isEditable(activeEl)
    if (editableFocused) {
      editableFocus = true
      focusedEditable = editableHost(activeEl)
    } else {
      editableFocus = false
      focusedEditable = null
    }
    if (!editableFocused) {
      if ((pinned || fallbackPinned) && !focusLostSince) focusLostSince = Date.now()
      if (focusLostSince && Date.now() - focusLostSince > 400) keyboardIgnored = true
    } else {
      focusLostSince = 0
      keyboardIgnored = false
    }
    if (!baselineHeight && (height > 0 || layoutHeight > 0)) {
      baselineHeight = Math.max(height, layoutHeight)
    }
    // Baseline only grows. A keyboard can shrink the visible height, but it
    // must never shrink the baseline itself, otherwise a missed focus event
    // (or a page that starts with the keyboard open) would disable detection.
    if (height > baselineHeight) baselineHeight = height
    if (height >= baselineHeight) keyboardIgnored = false
    var keyboard = !keyboardIgnored && scale <= 1.01 && baselineHeight > 0 &&
      baselineHeight - height > KEYBOARD_THRESHOLD

    var endedKeyboard = wasKeyboard && !keyboard
    if (wasKeyboard && !keyboard && editableFocused) fallbackSuppressed = true
    wasKeyboard = keyboard
    if (endedKeyboard) resetPageScroll()

    // iOS 14 fallback: if the editable is focused, the keyboard has had time to
    // open, and neither viewport metric shrank, assume a docked IPad keyboard
    // and shrink the app just enough (conservatively) to lift the input above
    // it. Only do this when the focused field actually sits near the bottom.
    var useFallback = false
    var fallbackHeight = 0
    var estimatedKeyboard = 0
    if (!keyboard && !fallbackSuppressed && ALLOW_FALLBACK && editableFocused &&
        scale <= 1.01 && baselineHeight > 0 &&
        Date.now() - focusStartedAt >= FALLBACK_DELAY) {
      var host = focusedEditable || editableHost(document.activeElement)
      var rect = null
      try { if (host && host.getBoundingClientRect) rect = host.getBoundingClientRect() } catch (error) { /* ignore */ }
      var shortSide = Math.min(window.innerWidth || 0, window.innerHeight || 0)
      estimatedKeyboard = shortSide > 0
        ? Math.min(500, Math.max(260, Math.round(shortSide * 0.45)))
        : Math.min(500, Math.round(baselineHeight * 0.48) + 20)
      if (estimatedKeyboard > baselineHeight - 160) estimatedKeyboard = Math.max(0, baselineHeight - 160)
      if (fallbackPinned) {
        // Once active, keep the fallback until focus is lost or real viewport
        // metrics take over. Re-testing the already-lifted input's rect here
        // would make the layout oscillate.
        fallbackHeight = Number(fallbackPinned)
        useFallback = true
      } else if (rect && rect.width > 0 && rect.height > 0 &&
          estimatedKeyboard > 0 && rect.bottom > baselineHeight - estimatedKeyboard + 8) {
        fallbackHeight = Math.max(160, baselineHeight - estimatedKeyboard)
        useFallback = true
      }
    }

    state.layoutHeight = layoutHeight
    state.visualHeight = height
    state.offsetTop = offsetTop
    state.scale = Math.round(scale * 1000) / 1000
    state.innerHeight = innerHeight
    state.keyboard = keyboard
    if (keyboard) state.keyboardSeen = true
    state.keyboardIgnored = keyboardIgnored
    state.fallback = useFallback
    if (useFallback) state.fallbackSeen = true
    state.fallbackHeight = fallbackHeight
    state.estimatedKeyboard = estimatedKeyboard
    state.active = activeInfo()
    state.baselineHeight = baselineHeight
    state.editableFocused = editableFocused
    state.updatedAt = Date.now()
    var newMin = state.minVisualHeight === null || height < state.minVisualHeight
    if (newMin) state.minVisualHeight = height
    if (state.minInnerHeight === null || innerHeight < state.minInnerHeight) state.minInnerHeight = innerHeight
    if (offsetTop > state.maxOffsetTop) state.maxOffsetTop = offsetTop

    var rootEl = document.documentElement
    if (keyboard) {
      clearFallback(rootEl)
      var next = height + ':' + offsetTop
      if (next !== pinned) {
        pinned = next
        rootEl.style.setProperty('--dsh-legacy-keyboard-height', height + 'px')
        rootEl.style.setProperty('--dsh-legacy-keyboard-top', offsetTop + 'px')
        rootEl.setAttribute('data-dsh-legacy-keyboard', '')
      }
      ensurePolling()
    } else if (useFallback) {
      clearPrimary(rootEl)
      var fbKey = String(fallbackHeight)
      if (fbKey !== fallbackPinned) {
        fallbackPinned = fbKey
        rootEl.style.setProperty('--dsh-legacy-fallback-height', fallbackHeight + 'px')
        rootEl.setAttribute('data-dsh-legacy-keyboard-fallback', '')
      }
      ensurePolling()
    } else {
      clearPrimary(rootEl)
      clearFallback(rootEl)
      stopPollingIfIdle()
      if ((window.scrollY || 0) > 0.5) resetPageScroll()
    }

    // Read the final geometry for the debug report.
    var root = document.getElementById('root')
    if (root) {
      var rootRect = root.getBoundingClientRect()
      state.rootHeight = Math.round(rootRect.height)
      state.rootTop = Math.round(rootRect.top)
    }
    if (newMin) {
      state.minSnapshot = {
        visualHeight: height,
        innerHeight: innerHeight,
        layoutHeight: layoutHeight,
        offsetTop: offsetTop,
        baselineHeight: baselineHeight,
        keyboard: keyboard,
        fallback: useFallback,
        editableFocused: editableFocused,
        rootHeight: state.rootHeight,
        rootTop: state.rootTop,
        active: state.active,
      }
    }
  }

  function schedule() {
    if (scheduled) return
    scheduled = window.requestAnimationFrame(function () {
      scheduled = 0
      measureAndApply()
    })
  }

  function resetPageScroll() {
    try { window.scrollTo(0, 0) } catch (error) { /* ignore */ }
    setTimeout(function () {
      try { window.scrollTo(0, 0) } catch (error) { /* ignore */ }
    }, 150)
    setTimeout(function () {
      try { window.scrollTo(0, 0) } catch (error) { /* ignore */ }
    }, 450)
  }

  // Keyboard animations can update visualViewport after focus/blur without a
  // final resize event on every Safari release. Re-apply after the animation.
  function settle() {
    measureAndApply()
    schedule()
    for (var i = 0; i < settleTimers.length; i++) clearTimeout(settleTimers[i])
    settleTimers = []
    var delays = [60, 150, 300, 500, 800]
    for (var j = 0; j < delays.length; j++) settleTimers.push(setTimeout(measureAndApply, delays[j]))
  }

  window.addEventListener('resize', schedule)
  window.addEventListener('orientationchange', settle)
  window.addEventListener('focusin', function (event) {
    var host = editableHost(event.target) || editableHost(document.activeElement)
    if (host) {
      keyboardIgnored = false
      if (!editableFocus) {
        focusStartedAt = Date.now()
        fallbackSuppressed = false
      }
      editableFocus = true
      focusedEditable = host
    } else {
      editableFocus = false
      focusedEditable = null
    }
    settle()
  }, true)
  window.addEventListener('focusout', function (event) {
    var leftEditable = isEditable(event.target)
    setTimeout(function () {
      var host = editableHost(document.activeElement)
      if (host) {
        editableFocus = true
        focusedEditable = host
      } else {
        editableFocus = false
        focusedEditable = null
        fallbackSuppressed = false
        if (leftEditable && (pinned || fallbackPinned)) {
          // The keyboard is being dismissed (or focus left the editor). Do not
          // let a stale visualViewport height keep the app pinned.
          keyboardIgnored = true
        }
      }
      measureAndApply()
    }, 0)
    settle()
  }, true)
  window.addEventListener('pageshow', settle)
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', schedule)
    window.visualViewport.addEventListener('scroll', schedule)
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', settle, { once: true })
  } else {
    settle()
  }
}

export function legacyViewportScript() {
  return '(' + installLegacyViewport.toString() + ')();'
}
