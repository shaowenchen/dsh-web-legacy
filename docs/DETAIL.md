# Web(Legacy) (version-matched to DSH)

Serves the official DSH Web UI at `/legacy/` for iOS 14 / Safari 14 WebViews, with functionality matching the standard Web UI.

## How it works

- **Offline build**: `tools/build-legacy.mjs` reads the installed DSH version, `dsh-web-frontend/dist`, and every `dsh.client` package, lowers JS to ES2019, applies CSS fallbacks, and writes `<dsh-version>/` at the repository root. Each client bundle is IIFE-isolated so downlevel helper names cannot collide when scripts are concatenated in one page.
- **Startup**: the plugin selects only the artifact directory matching the running DSH version. A missing artifact logs a clear warning and falls back to the old minimal UI; it never starts Vite/npm.
- **Requests**: `/legacy/` proxies the host root index and rewrites base/polyfill/boot-ready script; `/legacy/plugins/` serves prebuilt bundles/chunks and proxies static assets; `/legacy/api/` proxies HTTP/SSE; `/legacy/api/remote.mux` proxies the WebSocket mux. The root `/` is untouched. The floating debug overlay is off by default and injected only when the `debugOverlay` plugin setting (Plugins > Web(Legacy) > Settings) is enabled.

## Polyfills and CSS fallbacks

JS is emitted at ES2019; `core-js/stable` loaded first plus custom `crypto.randomUUID`, `AbortSignal.any/timeout`, `requestIdleCallback`, `Intl.Segmenter`, `WeakRef`/`FinalizationRegistry` and clipboard fallbacks. CSS gets fallback declarations for `color-mix()`, `:focus-visible` -> `:focus`, `dvh` -> `vh`, logical/`inset` property expansion, `-webkit-` prefixes and `overflow: clip` -> `hidden`. Flex `gap` needs iOS 14.5+; `aspect-ratio`, `@container` and similar degrade naturally.

## Multiple versions

Artifacts live in `<dsh-version>/` at the repository root; several versions can coexist and startup picks the exact match. Run `tools/build-legacy.mjs` for each DSH version to add or refresh a matching directory.

## Usage and limits

With a standard-UI Cookie open `/legacy/` directly; otherwise `/legacy/?token=<token>` shows a login page that exchanges the token. `/?mode=legacy` (and `/#legacy`) redirects the root entry to `/legacy/` while leaving the root `/` and all other routes unchanged; with a token it redirects server-side to `/legacy/?token=<token>`. Client plugins installed at runtime require rebuilding the legacy artifacts; a missing bundle answers `legacy bundle not prepared`. Without a matching artifact the plugin falls back to the old minimal chat UI if present. Login relies on the root `/?token=` exchange; behind a prefix-stripping proxy sign in through the standard UI first.

Per-version adaptation notes (one file per DSH version): [versions/README.md](./versions/README.md) (Chinese).
