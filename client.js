/**
 * dsh-web-legacy — browser half.
 *
 * Registers the Web(Legacy) settings form on the Plugins page. Toggling the
 * sliding switch writes the host row's debugOverlay config immediately; the
 * host plugin injects the floating debug overlay into /legacy/ only while that
 * value is true.
 */
window.__ModuleLoader__.load({
  id: 'dsh-web-legacy',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useId, useState, useSyncExternalStore } = React

    const NS = 'dshWebLegacy'
    const ENTRY_ID = 'dsh-web-legacy'
    const ROW_KEY = 'dsh-web-legacy#dsh-web-legacy'
    const FIELD = 'debugOverlay'

    const EN = {
      'config.title': 'Show debug overlay',
      'config.description': 'Inject the floating in-page debug overlay into /legacy/ for error and viewport reports. Off by default; reload the legacy page after changing this setting.',
      'config.enabled': 'Enabled',
      'config.disabled': 'Disabled',
      'config.summary': 'Debug overlay',
      'config.summaryOn': 'Debug overlay: on',
      'config.summaryOff': 'Debug overlay: off',
      'config.toggleOn': 'Show debug overlay: enabled. Click to disable.',
      'config.toggleOff': 'Show debug overlay: disabled. Click to enable.',
      'config.saving': 'Saving…',
      'config.saved': 'Saved',
      'config.failed': 'Failed to save the debug overlay setting',
      'config.loading': 'Loading legacy plugin configuration…',
      'config.readOnly': 'This profile is read-only; the debug overlay setting cannot be changed here.',
      'config.unavailable': 'Legacy plugin configuration is unavailable in this profile.',
      'config.reloadHint': 'Reload /legacy/ after changing this setting.',
    }

    const ZH = {
      'config.title': '显示调试悬浮框',
      'config.description': '在 /legacy/ 页面注入悬浮调试框，用于查看错误和视口状态。默认关闭；修改后请刷新 legacy 页面。',
      'config.enabled': '已开启',
      'config.disabled': '已关闭',
      'config.summary': '调试悬浮框',
      'config.summaryOn': '调试悬浮框：开启',
      'config.summaryOff': '调试悬浮框：关闭',
      'config.toggleOn': '显示调试悬浮框：已开启，点击关闭',
      'config.toggleOff': '显示调试悬浮框：已关闭，点击开启',
      'config.saving': '保存中…',
      'config.saved': '已保存',
      'config.failed': '保存调试悬浮框设置失败',
      'config.loading': '正在读取 legacy 插件配置…',
      'config.readOnly': '当前 profile 为只读，无法在这里修改调试悬浮框设置。',
      'config.unavailable': '当前 profile 不支持 legacy 插件配置。',
      'config.reloadHint': '修改后请刷新 /legacy/ 页面。',
    }

    const styles = {
      root: { display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '560px', minWidth: 0, padding: '4px 0 16px', boxSizing: 'border-box' },
      field: { display: 'flex', flexDirection: 'column', gap: '8px' },
      label: { fontSize: '13px', fontWeight: 500, color: 'var(--dsw-alias-label-primary, inherit)' },
      description: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-secondary, inherit)', wordBreak: 'break-word' },
      row: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', minWidth: 0 },
      switchButton: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: '0 0 auto',
        minWidth: '44px',
        minHeight: '44px',
        padding: 0,
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
      },
      switchButtonDisabled: { cursor: 'default', opacity: 0.5 },
      track: {
        boxSizing: 'border-box',
        position: 'relative',
        display: 'block',
        width: '36px',
        height: '20px',
        padding: '2px',
        border: 0,
        borderRadius: '999px',
        background: 'var(--dsw-alias-border-l3, #c7c9d1)',
        transition: 'background .15s ease',
      },
      trackOn: { background: 'var(--dsw-alias-brand-primary, #4d6bfe)' },
      thumb: {
        display: 'block',
        width: '16px',
        height: '16px',
        borderRadius: '50%',
        background: 'var(--dsw-alias-switch-thumb, #fff)',
        transition: 'transform 120ms ease, background 120ms ease',
      },
      thumbOn: {
        background: 'var(--dsw-alias-label-primary-foreground, #fff)',
        transform: 'translateX(16px)',
      },
      optionLabel: { fontSize: '13px', color: 'var(--dsw-alias-label-primary, inherit)' },
      note: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-secondary, inherit)' },
      error: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-state-error-primary, inherit)' },
    }

    function DebugOverlayForm({ form, tt, view }) {
      const state = form && form.state
      const value = state && state.value && typeof state.value === 'object' ? state.value : {}
      const saved = value[FIELD] === true
      const [busy, setBusy] = useState(false)
      const [status, setStatus] = useState(null)
      const id = useId()

      if (view === 'summary') {
        return tt(saved ? 'config.summaryOn' : 'config.summaryOff')
      }
      if (!form) {
        return h('p', { style: styles.note }, tt('config.unavailable'))
      }

      const writable = Boolean(state && state.writable)
      const loading = Boolean(state && state.status === 'loading')
      const disabled = !writable || loading || busy
      const toggleTitleKey = disabled
        ? (saved ? 'config.summaryOn' : 'config.summaryOff')
        : (saved ? 'config.toggleOn' : 'config.toggleOff')
      const setEnabled = (next) => {
        if (disabled) return
        setBusy(true)
        setStatus(null)
        Promise.resolve()
          .then(() => form.mutate([{ op: 'set', path: [FIELD], value: next }], state && state.revision))
          .then((ok) => setStatus(ok ? 'saved' : 'error'))
          .catch(() => setStatus('error'))
          .finally(() => setBusy(false))
      }
      const statusKey = busy ? 'config.saving' : status === 'error' ? 'config.failed' : status === 'saved' ? 'config.saved' : null

      return h('div', { style: styles.root },
        h('div', { style: styles.field },
          h('span', { id, style: styles.label }, tt('config.title')),
          h('p', { id: `${id}-description`, style: styles.description }, tt('config.description')),
          h('div', { style: styles.row },
            h('button', {
              type: 'button',
              role: 'switch',
              'aria-checked': saved,
              'aria-labelledby': id,
              'aria-describedby': `${id}-description`,
              title: tt(toggleTitleKey),
              disabled,
              style: { ...styles.switchButton, ...(disabled ? styles.switchButtonDisabled : {}) },
              onClick: () => setEnabled(!saved),
            }, h('span', { 'aria-hidden': 'true', style: { ...styles.track, ...(saved ? styles.trackOn : {}) } },
              h('span', { style: { ...styles.thumb, ...(saved ? styles.thumbOn : {}) } }))),
            h('span', { style: styles.optionLabel }, tt(saved ? 'config.enabled' : 'config.disabled'))),
          loading
            ? h('p', { style: styles.note }, tt('config.loading'))
            : writable ? null : h('p', { style: styles.note }, tt('config.readOnly')),
          h('p', { style: styles.note }, tt('config.reloadHint')),
          statusKey ? h('p', {
            role: 'status',
            style: statusKey === 'config.failed' ? styles.error : styles.note,
          }, tt(statusKey)) : null))
    }

    function ConfigPage(props) {
      const { controller, tt, view } = props
      const subscribe = useCallback((listener) => controller.subscribe(listener), [controller])
      const getSnapshot = useCallback(() => controller.getSnapshot(), [controller])
      const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
      const form = { state, mutate: (ops, revision) => controller.mutate(ops, revision) }
      return h(DebugOverlayForm, { form, tt, view })
    }

    return {
      name: 'dsh-web-legacy',
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en: EN, zh: ZH }), 'dsh-web-legacy: labels')
        const tt = ctx.locale.bind(NS)
        const controller = ctx.configForms.get(ENTRY_ID)

        ctx.effect(() => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: ENTRY_ID,
          locale: NS,
        }, (props) => h(ConfigPage, { ...props, tt, controller }))), 'dsh-web-legacy: bundle settings')

        ctx.effect(() => ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
          name: 'plugins.row.config',
          key: ROW_KEY,
          locale: NS,
        }, (props) => h(ConfigPage, { ...props, tt, controller }))), 'dsh-web-legacy: row settings')
      },
    }
  },
})
