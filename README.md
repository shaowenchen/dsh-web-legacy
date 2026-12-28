# dsh-web-legacy

English | [简体中文](./README.zh-CN.md)

Serves the **official DSH Web UI at `/legacy/` for iOS 14 / Safari 14**. It is not a hand-written minimal clone: the running DSH version's official shell and all client plugin bundles are downleveled offline for Safari 14, so `/legacy/` has the same functionality as the standard Web UI and its artifacts are versioned one-to-one with DSH.

## How it works

| Phase | What happens |
|---|---|
| Offline build | `tools/build-legacy.mjs` reads the installed DSH version, `dsh-web-frontend/dist`, and every installed `dsh.client` package (including profile plugins), lowers JS to ES2019, injects polyfills, transforms CSS with Safari 14 fallbacks, and writes `legacy/<dsh-version>/` |
| Plugin startup | Reads the running DSH version (the `@deepseek-ai/dsh-app-boot` package version) and selects only `legacy/<version>/`. Missing version -> clear warning and fallback to the old minimal UI if present, otherwise no routes. Never starts Vite/npm |
| Request time | `/legacy/` proxies the host's root index and rewrites base/polyfill/READY script; `/legacy/plugins/` serves prebuilt shell plugin bundles/chunks (static assets re-fetched from the host); `/legacy/api/` proxies HTTP/SSE; `/legacy/api/remote.mux` proxies the WebSocket mux. The root `/` is untouched |

The `/legacy/` page runs the official DSH Web client (same shell and plugins), so chat, workspaces, settings, model selection, plugin management and more match `/`; only the URL prefix and the downleveled assets differ.

## Downleveling

- JS: `esbuild` with `target: es2019` (Safari 14 syntax ceiling; no `??=`, `||=`, `&&=`, class static blocks, optional chaining, or nullish coalescing). Each client bundle is wrapped in an IIFE so hoisted helpers from different concatenated bundles cannot collide.
- Polyfills (`assets/legacy-polyfills.js`, loaded before every boot script): `core-js/stable` (`structuredClone`, `URL.parse/canParse`, `Object.hasOwn`, `Array.at/findLast/toSorted`, `Promise.withResolvers`, `Set` methods, `Array.fromAsync`, `RegExp.escape`, ...) plus custom fills: `crypto.randomUUID`, `AbortSignal.any/timeout`, `requestIdleCallback`, `Intl.Segmenter` (grapheme/word fallback), `WeakRef`/`FinalizationRegistry` stubs and `navigator.clipboard.writeText`.
- CSS: fallback declarations for `color-mix()`, `:focus-visible` -> `:focus`, `dvh/svh/lvh` -> `vh`, physical fallbacks for `inset`/`margin-inline`/logical properties, `-webkit-` prefixes for `backdrop-filter`/`user-select`/`appearance`, `overflow: clip` -> `hidden`.
- Not fully fixable: flexbox `gap` needs iOS 14.5+ (Safari 14.1); `aspect-ratio`, `@container`, `@layer`, `text-wrap` degrade or are ignored by older WebViews. iOS 14.5 or newer is recommended.
- The older minimal chat UI in `web-legacy/dist` is kept only as a fallback when no version-matched artifact exists.

## Multiple DSH versions, one-to-one

- Artifacts live under `legacy/<dsh-version>/`; startup selects the exact version directory. Several version directories may coexist in one plugin.
- The local build for **0.4.0-rc.1** produces 127 client packages and 243 bundles (including plugins installed in the local profile). The `legacy/` artifacts are generated build output and are not committed; run `tools/build-legacy.mjs` after cloning.
- Per-version adaptation notes (one file per DSH version): [docs/versions/README.md](./docs/versions/README.md) (Chinese).

## Layout

```
dsh-web-legacy/
├── lib/index.js            # plugin entry: version detection, artifact selection, routes, fallback
├── lib/legacy.js           # /legacy index rewrite, bundle hosting, asset proxy
├── lib/proxy.js            # /legacy/api HTTP/SSE + WebSocket mux proxy
├── lib/static.js           # old minimal UI static server (fallback)
├── assets/login.html       # login page when no Cookie; exchanges token then enters /legacy/
├── legacy/<dsh-version>/   # offline artifacts (shell/, plugins/, manifest.json)
├── tools/
│   ├── build-legacy.mjs    # offline builder
│   ├── transform.mjs       # JS/CSS downlevel rules
│   ├── polyfills.js        # core-js + custom polyfill entry
│   └── verify-legacy.mjs   # artifact completeness + ES2020 syntax verification
├── web-legacy/             # old minimal frontend (fallback only)
└── test/                   # node:test suite
```

## Rebuild / update a version

```bash
cd /home/shaowenchen/Code/dsh-web-legacy/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$DSH_INSTALL_DIR" \
  --profile-dir "$DSH_PROFILE_DIR" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version 0.4.0-rc.1
```

- `--dsh-install` points at the installed `@deepseek-ai/dsh` package (defaults to `DSH_INSTALL_DIR`).
- `--profile-dir` adds client plugins installed in a profile (e.g. `~/.dsh/profiles/web`); optional.
- Output goes to `--out/<dsh-version>/`; running the builder for different versions into the same `--out` builds multiple version directories.

## Install and use

- Local profile: `dsh-web-legacy` is installed in the running `web` profile; alternatively use **Plugins -> Add plugin** with this directory.
- Other environments: install this package as a DSH plugin and make sure the matching `legacy/<dsh-version>/` directory is available next to it.
- Open `http://<host>:3080/legacy/`. A valid standard-UI Cookie enters directly; otherwise `/legacy/?token=<launch token>` shows the login page, exchanges the token, and enters `/legacy/`.
- `/` remains the standard DSH UI.

## Configuration

| Field | Default | Meaning |
|---|---|---|
| `legacyDir` | `<package>/legacy` (or `DSH_WEB_LEGACY_DIR`) | Root of versioned downleveled artifacts |
| `route` | `/legacy` | Legacy route prefix; it always uses `route + '/plugins'` and `route + '/api'` |
| `apiBase` | unset (local DSH listener) | Upstream origin for API/index/plugin asset forwarding |
| `apiPrefix` | `/api` | Upstream API prefix |
| `preserveHost` | `true` | Keep the Host header upstream (required when forwarding to the same DSH) |
| `tlsInsecure` | `false` | Skip TLS verification for an explicit https upstream |
| `distDir` | `<package>/web-legacy/dist` | Old minimal fallback only |

## Verification

```bash
cd /home/shaowenchen/Code/dsh-web-legacy
node --test --test-force-exit test/*.test.mjs       # 12 passing
node tools/verify-legacy.mjs --version 0.4.0-rc.1   # artifact verification passes
```

- Unit tests cover version selection/mismatch warning, official index rewrite (base/polyfill/READY), `/legacy/plugins` combo/chunk/asset proxy, `/legacy/api` proxy, old fallback behavior, SSE without buffering, and WebSocket upgrade.
- Live run: the isolated real DSH 0.4.0-rc.1 host plus an authenticated Headless Chrome loaded `/legacy/`; the full official UI booted (session list, workspaces, model picker, Plugins page), with no console errors and no failed requests; API calls were served through `/legacy/api/*`.
- Safari 14 simulation: before page load, the tab deleted `Object.hasOwn`, `Array.prototype.at/findLast/toSorted`, `Promise.withResolvers`, `replaceAll`, `URL.parse/canParse`, `structuredClone`, `crypto.randomUUID`, `AbortSignal.any/timeout`, `requestIdleCallback`, `Intl.Segmenter`, `WeakRef`, `navigator.clipboard`; the UI still booted completely and every capability was restored by the polyfills, with no exceptions.
- No real iOS 14 device was available. JS is emitted at ES2019 and syntax-verified; CSS has the fallbacks above, but residual iOS 14.0–14.4 CSS gaps (flex `gap`) cannot be fixed from JS. Real-device acceptance should use iOS 14.5+.

## Known limitations

- Client plugins installed or enabled after a build are not in the existing artifacts; rerun `build-legacy.mjs` and reload/restart DSH, or `/legacy/plugins` reports `legacy bundle not prepared`.
- A new DSH version may introduce browser capabilities that cannot run on iOS 14; extend `tools/polyfills.js` / `tools/transform.mjs` when needed. `verify-legacy.mjs` blocks leftover syntax first.
- Login depends on the root `/?token=` exchange; behind a prefix-stripping reverse proxy, sign in through the standard UI first.
- Client-side plugin HMR still runs on old WebViews, but newly installed plugin browser bundles still require rebuilding the legacy artifacts before they can load.
