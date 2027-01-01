# dsh-web-legacy

English | [简体中文](./README.zh-CN.md)

Serves the official DSH Web UI at `/legacy/` for iOS 14 / Safari 14 WebViews. The legacy assets are built offline from the running DSH version and selected by version.

Repository: <https://github.com/shaowenchen/dsh-web-legacy>

## Versions

| DSH version | Plugin version / Git tag | Legacy directory |
| --- | --- | --- |
<!-- legacy-version-rows:start -->
| `0.4.0-rc.1` | `0.4.0-rc.1` | `0.4.0-rc.1/` |
<!-- legacy-version-rows:end -->

All updates for a DSH version use the same directory and tag. A new DSH version gets a new directory and tag. Pushing to `master` updates the matching tag through GitHub Actions; manual runs of **Update version tags** are also available. See [version notes](./docs/versions/README.md).

## Install

Install from GitHub:

```sh
dsh plugin --profile web add github:shaowenchen/dsh-web-legacy
```

Update to the latest commit on GitHub:

```sh
dsh plugin --profile web update dsh-web-legacy
```

Local `link:` and `file:` installs are deprecated. After making local changes, push them to GitHub first, then run the update command so the installed copy is refreshed from GitHub.

Restart `dsh web`.

The matching `<version>/` directory is included in the tag and repository. Rebuild only when refreshing client plugins:

```sh
cd <plugin-dir>/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/.."
node verify-legacy.mjs --version 0.4.0-rc.1
```

`<plugin-dir>` is normally `~/.dsh/profiles/web/node_modules/dsh-web-legacy`. Restart `dsh web` after building.

## Requirements

- DSH `>=0.4.0-rc.1 <1.0.0` and Node.js `>=20`.
- iOS 14 / Safari 14 WebView; iOS 14.5+ is recommended.

## Usage

- Open `http://<host>:3080/legacy/`; `/` stays the standard DSH UI.
- Without a standard-UI Cookie, open `/legacy/?token=<launch token>`.
- `/?mode=legacy` (optionally with `token=`) and `/#legacy` redirect to `/legacy/`.
- The floating debug overlay is off by default; enable `debugOverlay` in **Plugins > Web(Legacy) > Settings** and reload `/legacy/`.

## Configuration

| Field | Default | Meaning |
|---|---|---|
| `legacyDir` | `<package>` | Versioned legacy artifact directories |
| `route` | `/legacy` | Legacy route prefix |
| `apiBase` | local DSH listener | Upstream origin for index/API/assets |
| `apiPrefix` | `/api` | Upstream API prefix |
| `preserveHost` | `true` | Keep the Host header upstream |
| `tlsInsecure` | `false` | Skip TLS verification for an https upstream |
| `debugOverlay` | `false` | Show the floating debug overlay on `/legacy/` |

## Development

```sh
node --test --test-force-exit test/*.test.mjs
node tools/verify-legacy.mjs --version 0.4.0-rc.1
```

Build, verify, commit, move the version tag and push in one step:

```sh
npm run release -- \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web"
```

Use `--no-push` to stop after the local commit and tag move, or `--skip-tests` to skip the test suite.

Auto-rebuild the legacy artifact on source changes:

```sh
npm run watch:legacy -- \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web"
```

Refresh `/legacy/` after a rebuild; reload the Web(Legacy) plugin after changing host-side `lib/` files.

Watch mode also rebuilds `web-legacy/dist` when fallback UI sources change. Open `/legacy/` pages poll `/legacy/__version` and reload automatically when the artifact build or plugin instance changes.

The builder always takes `dsh-web-legacy`'s own browser bundle from this checkout, even when the profile copy still points at an older GitHub revision.

Add `--release` (or use `npm run watch:legacy:release -- ...`) to also run verification and tests, commit, move the version tag and push after each rebuild.

After pushing, refresh the installed profile copy from GitHub with `dsh plugin --profile web update dsh-web-legacy`; do not install the profile plugin from a local `link:` or `file:` path.

See [docs/DETAIL.md](./docs/DETAIL.md) for how it works, downleveling details and limitations. Per-version notes: [docs/versions/README.md](./docs/versions/README.md).
