// Injected into the legacy index page. It polls the host's lightweight version
// endpoint and reloads when the artifact build or host plugin instance changes.
// Keep this function ES2019-compatible for Safari 14.
function installLegacyAutoReload(config) {
  if (window.__DSH_LEGACY_AUTO_RELOAD_INSTALLED__) return
  window.__DSH_LEGACY_AUTO_RELOAD_INSTALLED__ = true
  var route = config && config.route ? config.route : '/legacy'
  var expectedBuild = config && config.buildId ? config.buildId : ''
  var expectedInstance = config && config.instance ? config.instance : ''
  var url = route + '/__version'
  var busy = false

  function isEditing() {
    var active = document.activeElement
    if (!active) return false
    var tag = String(active.tagName || '').toUpperCase()
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable === true
  }

  function check() {
    if (busy || document.hidden || isEditing()) return
    busy = true
    fetch(url + '?t=' + Date.now(), { credentials: 'same-origin' })
      .then(function (response) { return response.ok ? response.json() : null })
      .then(function (data) {
        if (!data) return
        var buildChanged = expectedBuild && data.buildId && data.buildId !== expectedBuild
        var instanceChanged = expectedInstance && data.instance && data.instance !== expectedInstance
        if (buildChanged || instanceChanged) window.location.reload()
      })
      .catch(function () { /* ignore transient polling failures */ })
      .then(function () { busy = false })
  }

  setInterval(check, 2000)
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) check()
  })
}

export function legacyAutoReloadScript(config) {
  return '(' + installLegacyAutoReload.toString() + ')(' + JSON.stringify(config || {}) + ');'
}
