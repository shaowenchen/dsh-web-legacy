# dsh-web-legacy

English | [简体中文](./README.zh-CN.md)

**Web(Legacy)** — serves the official DSH Web UI at `/legacy/` for older iOS 14+ WebViews. The running DSH version's official shell and every client plugin bundle are downleveled offline, so `/legacy/` matches the standard Web UI and its artifacts are versioned one-to-one with DSH.

Repository: <https://github.com/shaowenchen/dsh-web-legacy>

## Overview

### Plugin

Open `/legacy/` in Safari or any WebView on iOS 14 and later. The root `/` stays the standard DSH UI; `/legacy/` uses the same official shell and plugins with Safari 14-compatible assets, plus a mobile keyboard adapter and an optional in-page debug overlay.

### How it works

| Phase | What happens |
|---|---|
| Offline build | `tools/build-legacy.mjs` reads the installed DSH version, `dsh-web-frontend/dist`, and every installed `dsh.client` package (including profile plugins), lowers JS to ES2019, injects polyfills, transforms CSS with Safari 14 fallbacks, and writes `legacy/<dsh-version>/` |
| Plugin startup | Reads the running DSH version (the `@deepseek-ai/dsh-app-boot` package version) and selects only `legacy/<version>/`. Missing version -> clear warning and fallback to the old minimal UI if present, otherwise no routes. Never starts Vite/npm |
| Request time | `/legacy/` proxies the host's root index and rewrites base/polyfill/READY script; `/legacy/plugins/` serves prebuilt shell plugin bundles/chunks (static assets fetched from the host); `/legacy/api/` proxies HTTP/SSE; `/legacy/api/remote.mux` proxies the WebSocket mux. The root `/` is untouched |

## Supported versions

| DSH version / Git tag | Legacy artifact | Build ID | Packages / bundles | Notes |
| --- | --- | --- | --- | --- |
<!-- legacy-version-rows:start -->
| `0.4.0-rc.1` | `legacy/0.4.0-rc.1/` | `dca1684ef3a7207d` | 129 / 245 | [adaptation notes](./docs/versions/0.4.0-rc.1.md) |
<!-- legacy-version-rows:end -->

Tags contain source and the offline builder only; build the matching `legacy/<dsh-version>/` artifact locally after installing. Building into the default `legacy/` directory automatically refreshes the package version, these tables, `docs/versions/README.md`, and each `docs/versions/<version>.md` metadata; use `--no-sync` to skip. All updates for one DSH version rebuild that version's `legacy/<dsh-version>/` directory and move the same-version git tag to the new commit; a new DSH version gets a new `legacy/<new-version>/` directory and a new matching tag. The builder itself does not commit, push, or move tags.

## Install

Install from GitHub (default `master` branch):

```sh
dsh plugin --profile web add github:shaowenchen/dsh-web-legacy
```

Or install a local checkout:

```sh
dsh plugin --profile web add file:/path/to/dsh-web-legacy
```

Restart `dsh web` afterwards.

To pin a specific plugin revision, append a tag or commit; see [Versions and coexistence](#versions-and-coexistence).

The repository contains source and the offline builder; `legacy/` is generated build output and is not committed. Build the artifact for the running DSH version after installing:

```sh
cd <plugin-dir>/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version <dsh-version>
```

After a `dsh plugin` install, `<plugin-dir>` is normally `~/.dsh/profiles/web/node_modules/dsh-web-legacy`; for a local checkout it is the checkout path. Restart `dsh web` after building.

### Upgrade / Uninstall

```sh
dsh plugin --profile web update dsh-web-legacy
dsh plugin --profile web remove dsh-web-legacy
```

## Requirements

- DSH `>=0.4.0-rc.1 <1.0.0` and Node.js `>=20`.
- iOS 14 / Safari 14 WebView; iOS 14.5+ is recommended because flex `gap` is unavailable on iOS 14.0–14.4.

## Versions and coexistence

- **Pin a plugin revision:** `dsh plugin` forwards to pnpm, so a GitHub install accepts a git tag or commit after `#`:

  ```sh
  dsh plugin --profile web add github:shaowenchen/dsh-web-legacy#0.4.0-rc.1
  # or pin an exact commit
  dsh plugin --profile web add github:shaowenchen/dsh-web-legacy#<commit>
  ```

- **Plugin version and tag:** the plugin package version and git tag match the adapted DSH version, without a `v` prefix (for example `0.4.0-rc.1`). One repository holds all supported versions; each version has a `docs/versions/<dsh-version>.md` record and a row in the table above.
- **Same-version updates:** every change for an already-adapted DSH version is built into that version's existing `legacy/<dsh-version>/` directory, and the matching tag is moved to the new commit after the update. When DSH publishes a newer version (for example `0.4.0-rc.2`), create a new `legacy/<new-version>/` directory and a new tag for it.

- **Multiple DSH versions:** the install spec selects the plugin package revision, not the DSH-versioned artifacts. One plugin installation can hold artifacts for several DSH versions under `legacy/<dsh-version>/`; the plugin selects the one matching the running DSH version at startup. Build each version with `tools/build-legacy.mjs` into the same `legacy/` directory.
- **Multiple plugin versions in one profile:** a profile can install only one version of the `dsh-web-legacy` package. To run two plugin revisions side by side, use separate DSH profiles (for example `--profile web-a` and `--profile web-b`) or separate DSH installations.
- The current package version is `0.4.0-rc.1`; its `engines.dsh` range is `>=0.4.0-rc.1 <1.0.0`.

## Usage

- Open `http://<host>:3080/legacy/`. A valid standard-UI Cookie enters directly; otherwise open `/legacy/?token=<launch token>`, exchange the token on the login page, and enter `/legacy/`.
- `/` remains the standard DSH UI.
- The floating debug overlay is **off by default**. Enable it in **Plugins > Web(Legacy) > Settings** (`debugOverlay`); reload `/legacy/` after changing the setting.
- `http://<host>:3080/?mode=legacy` (optionally with `token=<launch token>`) redirects to `/legacy/`; the root redirect is server-side, so the token is preserved through the exchange. `/#legacy` and `/#legacy/` also redirect from the index. Only the root path `/` is matched; other paths and routes are untouched.
- Artifacts live in `legacy/<dsh-version>/`; the plugin selects the exact version at startup. Multiple version directories may coexist in one plugin.

## Downleveling

- **JS:** `esbuild` with `target: es2019` (Safari 14 syntax ceiling); every client bundle is wrapped in an IIFE so hoisted helpers from concatenated bundles cannot collide.
- **Polyfills:** `core-js/stable` (`structuredClone`, `URL.parse/canParse`, `Object.hasOwn`, `Array.at/findLast/toSorted`, `Promise.withResolvers`, `Set` methods, `Array.fromAsync`, `RegExp.escape`, ...) plus custom fills: `crypto.randomUUID`, `AbortSignal.any/timeout/reason/throwIfAborted`, `requestIdleCallback`, `ResizeObserverEntry.borderBoxSize/contentBoxSize`, `Response.bytes`, `Intl.Segmenter` fallback, `WeakRef`/`FinalizationRegistry` stubs, `navigator.clipboard.writeText` and lookbehind-free regex wrappers.
- **CSS:** fallback declarations for `color-mix()`, `:focus-visible` -> `:focus`, `dvh/svh/lvh` -> `vh`, physical fallbacks for `inset`/logical properties, `-webkit-` prefixes for `backdrop-filter`/`user-select`/`appearance`, `overflow: clip` -> `hidden`.
- **Not fully fixable:** flexbox `gap` needs iOS 14.5+; `aspect-ratio`, `@container`, `@layer`, `text-wrap` degrade or are ignored by older WebViews. The older minimal chat UI in `web-legacy/dist` is kept only as a fallback when no version-matched artifact exists.

## Configuration

| Field | Default | Meaning |
|---|---|---|
| `legacyDir` | `<package>/legacy` (or `DSH_WEB_LEGACY_DIR`) | Root of versioned downleveled artifacts |
| `route` | `/legacy` | Legacy route prefix; it always uses `route + '/plugins'` and `route + '/api'` |
| `apiBase` | unset (local DSH listener) | Upstream origin for API/index/plugin asset forwarding |
| `apiPrefix` | `/api` | Upstream API prefix |
| `preserveHost` | `true` | Keep the Host header upstream (required when forwarding to the same DSH) |
| `tlsInsecure` | `false` | Skip TLS verification for an explicit https upstream |
| `debugOverlay` | `false` | Show the floating debug overlay on `/legacy/`; toggled in **Plugins > Web(Legacy) > Settings** |
| `distDir` | `<package>/web-legacy/dist` | Old minimal fallback only |

## Rebuilding / adding a DSH version

Run the offline builder for the installed DSH version and verify the output:

```sh
cd <plugin-dir>/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version <dsh-version>
```

- `--dsh-install` points at the installed `@deepseek-ai/dsh` package (defaults to `DSH_INSTALL_DIR`).
- `--profile-dir` adds client plugins installed in a profile (e.g. `~/.dsh/profiles/web`); optional.
- Output goes to `--out/<dsh-version>/`; different versions can coexist under the same `--out`.
- Rebuild the current version's existing directory for every update; add a new directory and tag only when the adapted DSH version changes (for example `0.4.0-rc.2`).
- When `--out` is the plugin's default `legacy/` directory, the builder automatically updates `package.json` version, the README version tables, the `docs/versions` index, and the per-version build metadata. Use `--no-sync` to skip this.
- When a new DSH version needs an API or syntax fix, extend `tools/polyfills.js` or `tools/transform.mjs`; `tools/verify-legacy.mjs` blocks syntax problems first.
- Per-version adaptation notes (one file per DSH version): [docs/versions/README.md](./docs/versions/README.md) (Chinese).

## Verification

```sh
cd <plugin-dir>
node --test --test-force-exit test/*.test.mjs
node tools/verify-legacy.mjs --version 0.4.0-rc.1
```

- Unit tests cover version selection/mismatch warning, official index rewrite (base/polyfill/READY), `/legacy/plugins` combo/chunk/asset proxy, `/legacy/api` proxy, old fallback behavior, SSE without buffering, and WebSocket upgrade.
- Safari 14 simulation: after removing unavailable APIs before page load, the UI still booted and the polyfills restored them.
- Real-device debugging is handled through the in-page debug overlay and its `viewportState` / error report.

## Layout

```
dsh-web-legacy/
├── client.js               # Plugins page settings form for debugOverlay
├── lib/index.js            # plugin entry: version detection, artifact selection, routes, fallback
├── lib/legacy.js           # /legacy index rewrite, bundle hosting, asset proxy
├── lib/proxy.js            # /legacy/api HTTP/SSE + WebSocket mux proxy
├── lib/static.js           # old minimal UI static server (fallback)
├── lib/viewport.js         # iOS 14 / iPadOS keyboard viewport adapter
├── lib/debug-overlay.js    # in-page debug overlay and error report
├── assets/login.html       # login page when no Cookie; exchanges token then enters /legacy/
├── legacy/<dsh-version>/   # generated offline artifacts (not committed)
├── tools/
│   ├── build-legacy.mjs    # offline builder
│   ├── transform.mjs       # JS/CSS downlevel rules
│   ├── polyfills.js        # core-js + custom polyfill entry
│   └── verify-legacy.mjs   # artifact completeness + syntax verification
├── web-legacy/             # old minimal frontend (fallback only)
├── docs/versions/          # per-version adaptation records
└── test/                   # node:test suite
```

## Known limitations

- Client plugins installed or enabled after a build are not in the existing artifacts; rerun `build-legacy.mjs` and reload/restart DSH, or `/legacy/plugins` reports `legacy bundle not prepared`.
- A new DSH version may introduce browser capabilities that cannot run on iOS 14; extend `tools/polyfills.js` / `tools/transform.mjs` when needed.
- Login depends on the root `/?token=` exchange; behind a prefix-stripping reverse proxy, sign in through the standard UI first.
- On iPadOS Safari where the keyboard does not update `visualViewport.height`, the keyboard adapter uses a focus-based estimate and restores on focus loss/polling; occasional delay or extra spacing may occur.
