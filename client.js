/**
 * dsh-web-legacy — browser half.
 *
 * Registers the Web(Legacy) settings form on the Plugins page. The sliding
 * switch edits the host row's debugOverlay config; the host plugin injects the
 * floating debug overlay into /legacy/ only while that value is true.
 */
window.__ModuleLoader__.load({
  id: 'dsh-web-legacy',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useId, useState, useSyncExternalStore } = React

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
      'config.save': 'Save',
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
      'config.save': '保存',
      'config.saving': '保存中…',
      'config.saved': '已保存',
      'config.failed': '保存调试悬浮框设置失败',
      'config.loading': '正在读取 legacy 插件配置…',
      'config.readOnly': '当前 profile 为只读，无法在这里修改调试悬浮框设置。',
      'config.unavailable': '当前 profile 不支持 legacy 插件配置。',
      'config.reloadHint': '修改后请刷新 /legacy/ 页面。',
    }

    const styles = {
      root: { display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '560px', padding: '4px 0 16px' },
      field: { display: 'flex', flexDirection: 'column', gap: '8px' },
      label: { fontSize: '13px', fontWeight: 500, color: 'var(--dsw-alias-label-primary, inherit)' },
      description: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-secondary, inherit)' },
      row: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' },
      switch: {
        boxSizing: 'border-box',
        position: 'relative',
        flex: '0 0 auto',
        width: '36px',
        height: '20px',
        padding: '2px',
        border: 0,
        borderRadius: '999px',
        background: 'var(--dsw-alias-border-l3, #c7c9d1)',
        cursor: 'pointer',
        transition: 'background .15s ease',
      },
      switchOn: { background: 'var(--dsw-alias-brand-primary, #4d6bfe)' },
      switchDisabled: { cursor: 'default', opacity: 0.5 },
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
      button: {
        height: '34px',
        padding: '0 14px',
        fontSize: '13px',
        color: 'var(--dsw-alias-label-primary-foreground, #fff)',
        background: 'var(--dsw-alias-brand-primary, #4d6bfe)',
        border: 0,
        borderRadius: 'var(--dsw-radius-md, 6px)',
      },
      note: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-label-secondary, inherit)' },
      error: { margin: 0, fontSize: '12px', lineHeight: '18px', color: 'var(--dsw-alias-state-error-primary, inherit)' },
    }

    function DebugOverlayForm({ form, tt, view }) {
      const state = form && form.state
      const value = state && state.value && typeof state.value === 'object' ? state.value : {}
      const saved = value[FIELD] === true
      const [draft, setDraft] = useState(saved)
      const [busy, setBusy] = useState(false)
      const [status, setStatus] = useState(null)
      const id = useId()

      useEffect(() => {
        setDraft(saved)
      }, [saved])

      if (view === 'summary') {
        return tt(saved ? 'config.summaryOn' : 'config.summaryOff')
      }
      if (!form) {
        return h('p', { style: styles.note }, tt('config.unavailable'))
      }

      const writable = Boolean(state && state.writable)
      const loading = Boolean(state && state.status === 'loading')
      const unchanged = draft === saved
      const disabled = !writable || busy
      const save = () => {
        if (disabled || unchanged) return
        setBusy(true)
        setStatus(null)
        Promise.resolve()
          .then(() => form.mutate([{ op: 'set', path: [FIELD], value: draft }], state && state.revision))
          .then((ok) => setStatus(ok ? 'saved' : 'error'))
          .catch(() => setStatus('error'))
          .finally(() => setBusy(false))
      }

      return h('div', { style: styles.root },
        h('div', { style: styles.field },
          h('span', { id, style: styles.label }, tt('config.title')),
          h('p', { id: `${id}-description`, style: styles.description }, tt('config.description')),
          h('div', { style: styles.row },
            h('button', {
              type: 'button',
              role: 'switch',
              'aria-checked': draft,
              'aria-labelledby': id,
              'aria-describedby': `${id}-description`,
              disabled,
              style: { ...styles.switch, ...(draft ? styles.switchOn : {}), ...(disabled ? styles.switchDisabled : {}) },
              onClick: () => {
                setDraft(!draft)
                setStatus(null)
              },
            }, h('span', { 'aria-hidden': 'true', style: { ...styles.thumb, ...(draft ? styles.thumbOn : {}) } })),
            h('span', { style: styles.optionLabel }, tt(draft ? 'config.enabled' : 'config.disabled')),
            h('button', {
              type: 'button',
              disabled: disabled || unchanged,
              style: { ...styles.button, opacity: disabled || unchanged ? 0.5 : 1, cursor: disabled || unchanged ? 'default' : 'pointer' },
              onClick: save,
            }, tt(busy ? 'config.saving' : 'config.save'))),
          loading
            ? h('p', { style: styles.note }, tt('config.loading'))
            : writable ? null : h('p', { style: styles.note }, tt('config.readOnly')),
          h('p', { style: styles.note }, tt('config.reloadHint')),
          status ? h('p', {
            role: 'status',
            style: status === 'error' ? styles.error : styles.note,
          }, tt(status === 'error' ? 'config.failed' : 'config.saved')) : null))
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
