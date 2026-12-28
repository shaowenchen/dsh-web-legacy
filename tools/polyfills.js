// Runtime polyfills loaded before any DSH shell/bootstrap bundle on the legacy
// page. core-js covers ES built-ins plus web APIs (structuredClone, URL.parse,
// queueMicrotask); the custom block fills gaps core-js does not ship.
import 'core-js/stable'

;(function () {
  var g = typeof globalThis !== 'undefined' ? globalThis : window

  // crypto.randomUUID (Safari 15.4+)
  try {
    if (g.crypto && typeof g.crypto.randomUUID !== 'function' && typeof g.crypto.getRandomValues === 'function') {
      Object.defineProperty(g.crypto, 'randomUUID', {
        configurable: true,
        writable: true,
        value: function randomUUID() {
          var bytes = new Uint8Array(16)
          g.crypto.getRandomValues(bytes)
          bytes[6] = (bytes[6] & 0x0f) | 0x40
          bytes[8] = (bytes[8] & 0x3f) | 0x80
          var out = ''
          for (var i = 0; i < 16; i++) {
            var hex = (bytes[i] + 0x100).toString(16).slice(1)
            out += hex
            if (i === 3 || i === 5 || i === 7 || i === 9) out += '-'
          }
          return out
        },
      })
    }
  } catch (error) { /* ignore */ }

  // AbortSignal.any / AbortSignal.timeout (Safari 17.4+)
  if (typeof g.AbortSignal !== 'undefined') {
    // Safari 14 lacks AbortSignal.reason, AbortSignal.prototype.throwIfAborted,
    // AbortSignal.abort() and the abort(reason) argument (all Safari 15.4+).
    // The DSH client connection/gateway calls throwIfAborted() and reads reason
    // on every stream open; without this the connection retries forever.
    var abortReasons = typeof WeakMap === 'function' ? new WeakMap() : null
    var makeAbortError = function (message) {
      if (typeof g.DOMException === 'function') {
        try { return new g.DOMException(message || 'The operation was aborted.', 'AbortError') } catch (error) { /* fall through */ }
      }
      var error = new Error(message || 'The operation was aborted.')
      error.name = 'AbortError'
      return error
    }
    if (!('reason' in g.AbortSignal.prototype)) {
      var nativeAbort = g.AbortController && g.AbortController.prototype && g.AbortController.prototype.abort
      if (typeof nativeAbort === 'function') {
        try {
          g.AbortController.prototype.abort = function abort(reason) {
            if (reason !== undefined && abortReasons !== null) {
              try { abortReasons.set(this.signal, reason) } catch (error) { /* ignore */ }
            }
            return nativeAbort.call(this)
          }
        } catch (error) { /* ignore */ }
      }
      try {
        Object.defineProperty(g.AbortSignal.prototype, 'reason', {
          configurable: true,
          get: function () {
            if (!this.aborted) return undefined
            if (abortReasons !== null) {
              var stored = abortReasons.get(this)
              if (stored !== undefined) return stored
            }
            return makeAbortError()
          },
        })
      } catch (error) { /* ignore */ }
    }
    if (typeof g.AbortSignal.prototype.throwIfAborted !== 'function') {
      try {
        Object.defineProperty(g.AbortSignal.prototype, 'throwIfAborted', {
          configurable: true,
          writable: true,
          value: function throwIfAborted() {
            if (!this.aborted) return
            var reason = this.reason
            throw reason === undefined ? makeAbortError() : reason
          },
        })
      } catch (error) { /* ignore */ }
    }
    if (typeof g.AbortSignal.abort !== 'function') {
      try {
        g.AbortSignal.abort = function abort(reason) {
          var controller = new g.AbortController()
          controller.abort(reason)
          return controller.signal
        }
      } catch (error) { /* ignore */ }
    }
    if (typeof g.AbortSignal.any !== 'function') {
      g.AbortSignal.any = function any(signals) {
        var controller = new g.AbortController()
        var list = Array.from(signals || [])
        function abortFrom(source) {
          var reason = source && 'reason' in source ? source.reason : undefined
          if (reason === undefined && typeof g.DOMException === 'function') reason = new g.DOMException('Aborted', 'AbortError')
          controller.abort(reason)
        }
        for (var i = 0; i < list.length; i++) {
          var signal = list[i]
          if (!signal) continue
          if (signal.aborted) { abortFrom(signal); return controller.signal }
          signal.addEventListener('abort', function (event) { abortFrom(event.target) }, { once: true })
        }
        return controller.signal
      }
    }
    if (typeof g.AbortSignal.timeout !== 'function') {
      g.AbortSignal.timeout = function timeout(ms) {
        var controller = new g.AbortController()
        setTimeout(function () {
          var reason
          if (typeof g.DOMException === 'function') reason = new g.DOMException('The operation timed out.', 'TimeoutError')
          else { reason = new Error('The operation timed out.'); reason.name = 'TimeoutError' }
          controller.abort(reason)
        }, ms)
        return controller.signal
      }
    }
  }

  // requestIdleCallback (Safari does not implement it)
  if (typeof g.requestIdleCallback !== 'function') {
    g.requestIdleCallback = function requestIdleCallback(callback) {
      var start = Date.now()
      return setTimeout(function () {
        callback({
          didTimeout: false,
          timeRemaining: function () { return Math.max(0, 50 - (Date.now() - start)) },
        })
      }, 1)
    }
    g.cancelIdleCallback = function cancelIdleCallback(id) { clearTimeout(id) }
  }

  // ResizeObserverEntry.borderBoxSize/contentBoxSize arrived in Safari 15.4.
  // DSH chat layout iterates borderBoxSize, so Safari 14 throws on mount unless
  // the entry exposes it. Derive it from target.offsetWidth/Height or
  // contentRect (the only fields Safari 13.1+ has).
  try {
    if (typeof g.ResizeObserverEntry !== 'undefined' && g.ResizeObserverEntry.prototype) {
      var roProto = g.ResizeObserverEntry.prototype
      var sizeArray = function (inlineSize, blockSize) {
        return [{ inlineSize: Math.max(0, inlineSize), blockSize: Math.max(0, blockSize) }]
      }
      if (!('borderBoxSize' in roProto)) {
        Object.defineProperty(roProto, 'borderBoxSize', {
          configurable: true,
          enumerable: true,
          get: function () {
            var rect = this.contentRect || { width: 0, height: 0 }
            var target = this.target
            var width = target && typeof target.offsetWidth === 'number' && target.offsetWidth > 0 ? target.offsetWidth : rect.width
            var height = target && typeof target.offsetHeight === 'number' && target.offsetHeight > 0 ? target.offsetHeight : rect.height
            return sizeArray(width, height)
          },
        })
      }
      if (!('contentBoxSize' in roProto)) {
        Object.defineProperty(roProto, 'contentBoxSize', {
          configurable: true,
          enumerable: true,
          get: function () {
            var rect = this.contentRect || { width: 0, height: 0 }
            return sizeArray(rect.width, rect.height)
          },
        })
      }
      if (!('devicePixelContentBoxSize' in roProto)) {
        Object.defineProperty(roProto, 'devicePixelContentBoxSize', {
          configurable: true,
          enumerable: true,
          get: function () {
            var rect = this.contentRect || { width: 0, height: 0 }
            var ratio = typeof g.devicePixelRatio === 'number' && g.devicePixelRatio > 0 ? g.devicePixelRatio : 1
            return sizeArray(Math.round(rect.width * ratio), Math.round(rect.height * ratio))
          },
        })
      }
    }
  } catch (error) { /* ignore */ }

  // Response.bytes (Safari 18+). Used by the in-app PDF preview when reading
  // fetched file bodies; arrayBuffer() has been available since Safari 10.1.
  try {
    if (typeof g.Response !== 'undefined' && g.Response.prototype && typeof g.Response.prototype.bytes !== 'function') {
      Object.defineProperty(g.Response.prototype, 'bytes', {
        configurable: true,
        writable: true,
        value: function bytes() {
          return this.arrayBuffer().then(function (buffer) { return new Uint8Array(buffer) })
        },
      })
    }
  } catch (error) { /* ignore */ }

  // WeakRef / FinalizationRegistry (Safari 14.1+); strong-reference fallback
  if (typeof g.WeakRef !== 'function') {
    g.WeakRef = function WeakRef(target) { this._target = target }
    g.WeakRef.prototype.deref = function deref() { return this._target }
  }
  if (typeof g.FinalizationRegistry !== 'function') {
    g.FinalizationRegistry = function FinalizationRegistry() {}
    g.FinalizationRegistry.prototype.register = function register() {}
    g.FinalizationRegistry.prototype.unregister = function unregister() { return false }
  }

  // Intl.Segmenter fallback (grapheme / word / sentence); enough for UI text
  // measuring and word movement when the browser lacks grapheme segmentation.
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter !== 'function') {
    var graphemeSplit = function (str) {
      var segments = []
      var index = 0
      for (var i = 0; i < str.length;) {
        var point = typeof str.codePointAt === 'function' ? str.codePointAt(i) : str.charCodeAt(i)
        var length = point > 0xffff ? 2 : 1
        segments.push({ segment: str.slice(i, i + length), index: i, isWordLike: undefined })
        i += length
        index += length
      }
      return segments
    }
    var wordSplit = function (str) {
      var segments = []
      var matcher
      try { matcher = new RegExp('[\\p{L}\\p{N}_]+|[^\\p{L}\\p{N}_]+', 'gu') }
      catch (error) { matcher = new RegExp('[A-Za-z0-9_]+|[^A-Za-z0-9_]+', 'g') }
      var match
      var last = 0
      while ((match = matcher.exec(str)) !== null) {
        var segment = match[0]
        var wordLike = /[\p{L}\p{N}_]/u.test(segment)
        segments.push({ segment: segment, index: match.index, isWordLike: wordLike })
        last = match.index + segment.length
      }
      if (last < str.length) segments.push({ segment: str.slice(last), index: last, isWordLike: false })
      return segments
    }
    var sentenceSplit = function (str) {
      var segments = []
      var matcher = /[^.!?。！？]+[.!?。！？]*\s*/g
      var match
      var last = 0
      while ((match = matcher.exec(str)) !== null) {
        if (match[0] === '') break
        segments.push({ segment: match[0], index: match.index, isWordLike: undefined })
        last = match.index + match[0].length
      }
      if (last < str.length) segments.push({ segment: str.slice(last), index: last, isWordLike: undefined })
      return segments
    }
    var Segmenter = function Segmenter(locales, options) {
      this.resolvedOptions = function () { return { locale: 'en', granularity: (options && options.granularity) || 'grapheme' } }
      this._granularity = (options && options.granularity) || 'grapheme'
    }
    Segmenter.prototype.segment = function segment(input) {
      var str = String(input == null ? '' : input)
      var parts = this._granularity === 'word' ? wordSplit(str)
        : this._granularity === 'sentence' ? sentenceSplit(str)
        : graphemeSplit(str)
      var result = {
        containing: function (index) {
          for (var i = 0; i < parts.length; i++) {
            var part = parts[i]
            if (index >= part.index && index < part.index + part.segment.length) {
              return { segment: part.segment, index: part.index, input: str, isWordLike: part.isWordLike }
            }
          }
          return undefined
        },
      }
      result[Symbol.iterator] = function () {
        var i = 0
        return {
          next: function () {
            if (i < parts.length) {
              var part = parts[i++]
              return { value: { segment: part.segment, index: part.index, input: str, isWordLike: part.isWordLike }, done: false }
            }
            return { value: undefined, done: true }
          },
        }
      }
      return result
    }
    try { Intl.Segmenter = Segmenter } catch (error) { /* ignore */ }
  }

  // Lookbehind-free regex wrapper for Safari 14. Lookbehind syntax throws at
  // parse time there; the offline builder replaces lookbehind regex literals
  // with globalThis.__dshLegacyRegex(pattern, flags). The consumed boundary is
  // group 1 and is stripped from every exec() result.
  if (typeof g.__dshLegacyRegex !== 'function') {
    var compatRegexCache = Object.create(null)
    g.__dshLegacyRegex = function __dshLegacyRegex(pattern, flags) {
      var key = flags + '\n' + pattern
      var entry = compatRegexCache[key]
      if (!entry) {
        entry = { regex: new RegExp(pattern, flags) }
        compatRegexCache[key] = entry
      }
      var base = entry.regex
      var globalFlag = base.global
      var wrapper = {
        source: base.source,
        flags: base.flags || flags,
        global: globalFlag,
        ignoreCase: base.ignoreCase,
        multiline: base.multiline,
        unicode: base.unicode,
        sticky: base.sticky,
        dotAll: base.dotAll,
        _lastIndex: 0,
        exec: function exec(str) {
          base.lastIndex = globalFlag ? this._lastIndex : 0
          var match = base.exec(str)
          if (match === null) {
            if (globalFlag) this._lastIndex = 0
            return null
          }
          var prefix = match[1] || ''
          var result = []
          result.index = match.index + prefix.length
          result.input = match.input
          result[0] = prefix.length > 0 ? match[0].slice(prefix.length) : match[0]
          for (var i = 2; i < match.length; i++) result.push(match[i])
          if (globalFlag) this._lastIndex = base.lastIndex
          return result
        },
        test: function test(str) {
          return this.exec(str) !== null
        },
      }
      Object.defineProperty(wrapper, 'lastIndex', {
        configurable: true,
        get: function () { return this._lastIndex },
        set: function (value) { this._lastIndex = Number(value) || 0 },
      })
      return wrapper
    }
  }

  // navigator.clipboard.writeText fallback for older WebViews
  try {
    if (typeof navigator !== 'undefined' && !navigator.clipboard && typeof document !== 'undefined') {
      var writeText = function (text) {
        return new Promise(function (resolve, reject) {
          try {
            var area = document.createElement('textarea')
            area.value = String(text)
            area.setAttribute('readonly', '')
            area.style.position = 'fixed'
            area.style.opacity = '0'
            document.body.appendChild(area)
            area.select()
            var ok = document.execCommand('copy')
            document.body.removeChild(area)
            if (ok) resolve()
            else reject(new Error('copy command was rejected'))
          } catch (error) { reject(error) }
        })
      }
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: writeText },
      })
    }
  } catch (error) { /* ignore */ }
})()
