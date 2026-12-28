// Safari 14 downlevel helpers for the official DSH client assets.
//
// JS syntax is lowered by esbuild (target es2019, which mirrors Safari 14's
// supported syntax and avoids esbuild's overly conservative `safari14`
// destructuring guard). CSS features that Safari 14 lacks get conservative
// fallbacks; unsupported at-rules that only refine responsive layout are left
// for the browser to ignore safely.
import * as acorn from 'acorn'

const SAFE_REPLACEMENTS = [
  // Safari 15.4 added :focus-visible; :focus keeps keyboard focus styling
  // while also lighting up on pointer focus (cosmetic only).
  [/:focus-visible\b/g, ':focus'],
  // Dynamic viewport units are Safari 15.4+; plain vh is the safe fallback.
  [/(\d+(?:\.\d+)?)(?:dvh|svh|lvh)\b/g, '$1vh'],
  [/overflow\s*:\s*clip\b/g, 'overflow:hidden'],
]

const FALLBACK_PROPS = ['backdrop-filter', 'user-select', 'appearance']
const LOGICAL_PROPS = [
  'inset',
  'inset-inline',
  'inset-block',
  'margin-inline',
  'margin-block',
  'padding-inline',
  'padding-block',
]

export function safeCssReplacements(css) {
  let out = css
  for (const [pattern, replacement] of SAFE_REPLACEMENTS) out = out.replace(pattern, replacement)
  return out
}

function splitTopLevelCommas(text) {
  const parts = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '(') depth++
    else if (ch === ')') depth = Math.max(0, depth - 1)
    else if (ch === ',' && depth === 0) {
      parts.push(text.slice(start, i))
      start = i + 1
    }
  }
  parts.push(text.slice(start))
  return parts
}

function splitCssValues(text) {
  const values = []
  let depth = 0
  let start = -1
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '(') depth++
    else if (ch === ')') depth = Math.max(0, depth - 1)
    if (depth === 0 && /\s/.test(ch)) {
      if (start !== -1) {
        values.push(text.slice(start, i))
        start = -1
      }
    } else if (start === -1) {
      start = i
    }
  }
  if (start !== -1) values.push(text.slice(start))
  return values
}

function firstColorOf(argument) {
  // Drop a trailing percentage (e.g. `var(--x) 80%` -> `var(--x)`), preserving
  // var(...) and nested functions intact.
  let result = argument.trim()
  result = result.replace(/\s+\d+(?:\.\d+)?%\s*$/, '')
  if (result.includes('color-mix(')) result = replaceColorMix(result)
  return result.trim()
}

function replaceColorMix(value) {
  let out = ''
  let i = 0
  while (i < value.length) {
    const start = value.indexOf('color-mix(', i)
    if (start === -1) {
      out += value.slice(i)
      break
    }
    out += value.slice(i, start)
    let depth = 0
    let end = -1
    for (let j = start; j < value.length; j++) {
      if (value[j] === '(') depth++
      else if (value[j] === ')') {
        depth--
        if (depth === 0) { end = j; break }
      }
    }
    if (end === -1) {
      out += value.slice(start)
      break
    }
    const inner = value.slice(start + 'color-mix('.length, end)
    const args = splitTopLevelCommas(inner)
    if (args.length >= 2) {
      // First non-`in <space>` argument is the first color component.
      let colorIndex = 0
      if (/^\s*in\s+/i.test(args[0])) colorIndex = 1
      const color = args[colorIndex] !== undefined ? firstColorOf(args[colorIndex]) : args[0].trim()
      out += color
    } else {
      out += value.slice(start, end + 1)
    }
    i = end + 1
  }
  return out
}

function findDeclarationBounds(text, index) {
  // Walk back to the declaration start (after { or ;) at paren depth zero.
  let depth = 0
  let start = -1
  for (let i = index - 1; i >= 0; i--) {
    const ch = text[i]
    if (ch === ')') depth++
    else if (ch === '(') depth = Math.max(0, depth - 1)
    else if (depth === 0 && (ch === '{' || ch === '}' || ch === ';')) { start = i + 1; break }
  }
  if (start === -1) return null
  const colon = text.indexOf(':', start)
  if (colon === -1 || colon > index) return null
  const prop = text.slice(start, colon).trim()
  if (!/^(?:--)?[-a-zA-Z][-a-zA-Z0-9]*$/.test(prop)) return null
  // Walk forward to the declaration end at depth zero.
  depth = 0
  let end = text.length
  for (let i = index; i < text.length; i++) {
    const ch = text[i]
    if (ch === '(') depth++
    else if (ch === ')') depth = Math.max(0, depth - 1)
    else if (depth === 0 && (ch === ';' || ch === '}')) { end = i; break }
  }
  const value = text.slice(colon + 1, end).trim()
  return { declStart: start, propStart: start + text.slice(start, colon).length - prop.length, prop, value, end }
}

function addColorMixFallbacks(css) {
  let out = ''
  let cursor = 0
  let searchFrom = 0
  while (true) {
    const index = css.indexOf('color-mix(', searchFrom)
    if (index === -1) {
      out += css.slice(cursor)
      break
    }
    const bounds = findDeclarationBounds(css, index)
    if (bounds === null) {
      out += css.slice(cursor, index + 'color-mix('.length)
      cursor = index + 'color-mix('.length
      searchFrom = cursor
      continue
    }
    const fallbackValue = replaceColorMix(bounds.value)
    out += css.slice(cursor, bounds.declStart)
    if (fallbackValue !== bounds.value) {
      out += bounds.prop + ':' + fallbackValue + ';'
    }
    out += css.slice(bounds.declStart, bounds.end)
    cursor = bounds.end
    searchFrom = bounds.end
  }
  return out
}

function expandLogicalDeclarations(css) {
  const pattern = new RegExp('(^|[;{])(\\s*)(' + LOGICAL_PROPS.join('|') + ')(\\s*:\\s*)([^;{}]+)', 'g')
  return css.replace(pattern, (match, lead, space, prop, colon, value) => {
    const values = splitCssValues(value)
    let expanded = ''
    const pair = (a, b) => {
      const suffix = value.slice(value.length - 1) === ';' ? '' : ''
      expanded += a + ':' + values[0] + ';' + b + ':' + values[0] + ';' + suffix
    }
    if (prop === 'inset') {
      if (values.length === 1) expanded = ['top', 'right', 'bottom', 'left'].map(p => p + ':' + values[0] + ';').join('')
      else if (values.length === 2) expanded = `top:${values[0]};right:${values[1]};bottom:${values[0]};left:${values[1]};`
      else if (values.length === 3) expanded = `top:${values[0]};right:${values[1]};bottom:${values[2]};left:${values[1]};`
      else if (values.length === 4) expanded = `top:${values[0]};right:${values[1]};bottom:${values[2]};left:${values[3]};`
    } else if (prop === 'inset-inline' || prop === 'margin-inline' || prop === 'padding-inline') {
      const left = prop === 'inset-inline' ? 'left' : prop === 'margin-inline' ? 'margin-left' : 'padding-left'
      const right = prop === 'inset-inline' ? 'right' : prop === 'margin-inline' ? 'margin-right' : 'padding-right'
      if (values.length === 1) expanded = `${left}:${values[0]};${right}:${values[0]};`
      else if (values.length === 2) expanded = `${left}:${values[0]};${right}:${values[1]};`
    } else if (prop === 'inset-block' || prop === 'margin-block' || prop === 'padding-block') {
      const top = prop === 'inset-block' ? 'top' : prop === 'margin-block' ? 'margin-top' : 'padding-top'
      const bottom = prop === 'inset-block' ? 'bottom' : prop === 'margin-block' ? 'margin-bottom' : 'padding-bottom'
      if (values.length === 1) expanded = `${top}:${values[0]};${bottom}:${values[0]};`
      else if (values.length === 2) expanded = `${top}:${values[0]};${bottom}:${values[1]};`
    }
    if (!expanded) return match
    // Keep the original declaration after the physical fallback so modern
    // browsers (and RTL-aware ones) retain the logical form.
    return `${lead}${space}${expanded}${prop}${colon}${value}`
  })
}

function addPrefixedDeclarations(css) {
  const pattern = new RegExp('(^|[;{])(\\s*)(' + FALLBACK_PROPS.join('|') + ')(\\s*:\\s*)([^;{}]+)', 'g')
  return css.replace(pattern, (match, lead, space, prop, colon, value) => {
    if (new RegExp('-webkit-' + prop + '\\s*:').test(match)) return match
    return `${lead}${space}-webkit-${prop}${colon}${value};${space}${prop}${colon}${value}`
  })
}

export function transformCssText(css) {
  let out = safeCssReplacements(css)
  out = addPrefixedDeclarations(out)
  out = expandLogicalDeclarations(out)
  out = addColorMixFallbacks(out)
  return out
}

function looksLikeCss(text) {
  if (!text || text.length < 4) return false
  if (!text.includes(':')) return false
  if (text.includes('{') && text.includes('}')) return true
  return /(?:^|[;{]\s*)(?:--)?[-a-zA-Z][-a-zA-Z0-9]*\s*:/.test(text)
}

const JS_FEATURE_PATTERN = /:focus-visible|color-mix\(|\d(?:dvh|svh|lvh)\b|backdrop-filter|user-select\s*:|appearance\s*:|(?:^|[;{\s])(?:inset|inset-inline|inset-block|margin-inline|margin-block|padding-inline|padding-block)\s*:|overflow\s*:\s*clip/

function transformStringTokens(source) {
  const replacements = []
  let tokenizer
  try {
    tokenizer = acorn.tokenizer(source, {
      ecmaVersion: 'latest',
      sourceType: 'module',
      allowHashBang: true,
      allowAwaitOutsideFunction: true,
    })
  } catch (error) {
    throw new Error('cannot tokenize JS for CSS string rewrite: ' + error.message)
  }
  for (const token of tokenizer) {
    const label = token.type && token.type.label
    if (label !== 'string' && label !== 'template') continue
    const start = label === 'string' ? token.start + 1 : token.start
    const end = label === 'string' ? token.end - 1 : token.end
    if (end <= start) continue
    const raw = source.slice(start, end)
    if (!raw.includes(':') && !/dvh|svh|lvh/.test(raw)) continue
    let next = raw
    if (looksLikeCss(raw)) next = transformCssText(raw)
    else next = safeCssReplacements(raw)
    if (next !== raw) replacements.push({ start, end, text: next })
  }
  if (replacements.length === 0) return source
  let out = source
  for (let i = replacements.length - 1; i >= 0; i--) {
    const edit = replacements[i]
    out = out.slice(0, edit.start) + edit.text + out.slice(edit.end)
  }
  return out
}

function regexGroupEnd(pattern, start) {
  let depth = 0
  let inClass = false
  for (let i = start; i < pattern.length; i++) {
    const ch = pattern[i]
    if (ch === '\\') { i++; continue }
    if (inClass) {
      if (ch === ']') inClass = false
      continue
    }
    if (ch === '[') { inClass = true; continue }
    if (ch === '(') depth++
    else if (ch === ')') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

// Safari 14 does not implement positive/negative lookbehind (Safari 16.4+).
// Wrap such regex literals in a small runtime object that consumes the
// preceding boundary with a capture group and shifts exec() results back to
// the original match indices. Only the lookbehind-at-start forms used by the
// DSH client are handled; an unknown form fails the offline build loudly.
function compatLookbehindRegex(rawLiteral) {
  const flagsMatch = /\/([a-z]*)$/.exec(rawLiteral)
  if (!flagsMatch) return null
  const flags = flagsMatch[1]
  const pattern = rawLiteral.slice(1, rawLiteral.length - flags.length - 1)
  if (!pattern.startsWith('(?<=') && !pattern.startsWith('(?<!')) return null
  const positive = pattern.startsWith('(?<=')
  const groupStart = 4
  const groupEnd = regexGroupEnd(pattern, 0)
  if (groupEnd === -1) throw new Error('unsupported regex lookbehind: ' + rawLiteral)
  const body = pattern.slice(groupStart, groupEnd)
  const rest = pattern.slice(groupEnd + 1)
  // A nested capture inside the lookbehind would change group numbering for
  // the shifted result array; the DSH patterns never have one.
  let depth = 0
  let inClass = false
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (ch === '\\') { i++; continue }
    if (inClass) { if (ch === ']') inClass = false; continue }
    if (ch === '[') { inClass = true; continue }
    if (ch === '(') { depth++; throw new Error('unsupported nested group in regex lookbehind: ' + rawLiteral) }
  }
  let prefix
  if (positive) {
    // Positive lookbehind at the start: consume the same preceding text in
    // group 1; exec() strips the consumed prefix before returning.
    prefix = '((?:' + body + '))'
  } else if (body === '\\S') {
    // `(?<!\S)` means "start of input or preceded by whitespace".
    prefix = '(^|\\s)'
  } else {
    throw new Error('unsupported negative regex lookbehind: ' + rawLiteral)
  }
  return { pattern: prefix + rest, flags }
}

function rewriteLookbehindRegexLiterals(source) {
  if (!source.includes('(?<=') && !source.includes('(?<!')) return source
  const edits = []
  let tokenizer
  try {
    tokenizer = acorn.tokenizer(source, {
      ecmaVersion: 'latest',
      sourceType: 'module',
      allowHashBang: true,
      allowAwaitOutsideFunction: true,
    })
  } catch (error) {
    throw new Error('cannot tokenize JS for regex lookbehind rewrite: ' + error.message)
  }
  for (const token of tokenizer) {
    if (!token.type || token.type.label !== 'regexp') continue
    const raw = source.slice(token.start, token.end)
    const compat = compatLookbehindRegex(raw)
    if (compat === null) continue
    edits.push({
      start: token.start,
      end: token.end,
      text: 'globalThis.__dshLegacyRegex(' + JSON.stringify(compat.pattern) + ', ' + JSON.stringify(compat.flags) + ')',
    })
  }
  if (edits.length === 0) return source
  let out = source
  for (let i = edits.length - 1; i >= 0; i--) {
    const edit = edits[i]
    out = out.slice(0, edit.start) + edit.text + out.slice(edit.end)
  }
  return out
}

/**
 * Prepare one browser JavaScript bundle for Safari 14.
 * @param {string} source Original file text.
 * @param {import('esbuild').TransformOptions} options shared esbuild options.
 * @returns {Promise<string>}
 */
export async function transformJsSource(source, esbuild, options) {
  const { wrapIife = false, ...esbuildOptions } = options || {}
  let prepared = source
  prepared = rewriteLookbehindRegexLiterals(prepared)
  if (JS_FEATURE_PATTERN.test(source)) {
    prepared = transformStringTokens(prepared)
  }
  const result = await esbuild.transform(prepared, {
    loader: 'js',
    target: 'es2019',
    minify: true,
    legalComments: 'none',
    charset: 'utf8',
    ...esbuildOptions,
  })
  let code = result.code.replace(/(?:\r?\n)?\/\/# sourceMappingURL=[^\r\n]*(?:\r?\n)?$/, '')
  if (wrapIife) {
    // Client bundles are classic scripts concatenated/loaded in one global
    // scope; esbuild hoists downlevel helpers as top-level vars, so isolate
    // each script (and preserve classic-script `this === window`).
    code = '(function(){\n' + code + '\n}).call(typeof window !== "undefined" ? window : this);'
  }
  return code
}
