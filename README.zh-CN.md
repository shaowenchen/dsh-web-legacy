# dsh-web-legacy

[English](./README.md) | 简体中文

在 `/legacy/` 提供官方 DSH Web 界面，供 iOS 14 / Safari 14 WebView 使用。legacy 资源由当前 DSH 版本离线构建，并按版本自动选择。

仓库：<https://github.com/shaowenchen/dsh-web-legacy>

## 版本对应

| DSH 版本 | 插件版本 / Git tag | Legacy 目录 |
| --- | --- | --- |
<!-- legacy-version-rows:start -->
| `0.4.0-rc.1` | `0.4.0-rc.1` | `0.4.0-rc.1/` |
<!-- legacy-version-rows:end -->

同一 DSH 版本的更新沿用同一个目录和 tag；新的 DSH 版本会新建目录和同名 tag。推送到 `master` 后，GitHub Actions 会自动更新对应 tag，也可以在 Actions 中手动运行 **Update version tags**。详见[版本记录](./docs/versions/README.md)。

## 安装

从 GitHub 安装：

```sh
dsh plugin --profile web add github:shaowenchen/dsh-web-legacy
```

更新到 GitHub 最新提交：

```sh
dsh plugin --profile web update dsh-web-legacy
```

本地 `link:` 和 `file:` 安装方式已废弃。本地修改完成后必须先 push 到 GitHub，再执行 update 命令，让已安装副本从 GitHub 刷新。

安装后重启 `dsh web`。

对应的 `<version>/` 目录已包含在 tag 和仓库中；需要刷新客户端插件时再重新构建：

```sh
cd <plugin-dir>/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/.."
node verify-legacy.mjs --version 0.4.0-rc.1
```

`<plugin-dir>` 通常是 `~/.dsh/profiles/web/node_modules/dsh-web-legacy`。构建完成后重启 `dsh web`。

## 环境要求

- DSH `>=0.4.0-rc.1 <1.0.0`，Node.js `>=20`。
- iOS 14 / Safari 14 WebView；推荐 iOS 14.5+。

## 使用

- 打开 `http://<host>:3080/legacy/`；根路径 `/` 保持标准 DSH UI。
- 如果还没有标准界面 Cookie，请打开 `/legacy/?token=<launch token>`。
- `/?mode=legacy`（可同时带 `token=`）和 `/#legacy` 都会跳转到 `/legacy/`。
- 悬浮调试框默认关闭；在 **插件 > Web(Legacy) > 设置** 中开启 `debugOverlay` 后刷新 `/legacy/`。

## 配置

| 字段 | 默认值 | 说明 |
|---|---|---|
| `legacyDir` | `<package>` | 版本化 legacy 产物目录根 |
| `route` | `/legacy` | legacy 路由前缀 |
| `apiBase` | 本机 DSH 监听地址 | index、API 和资源的转发上游 |
| `apiPrefix` | `/api` | 上游 API 前缀 |
| `preserveHost` | `true` | 转发时保留 Host |
| `tlsInsecure` | `false` | 显式 HTTPS 上游跳过证书校验 |
| `debugOverlay` | `false` | 在 `/legacy/` 显示悬浮调试框 |

## 开发

```sh
node --test --test-force-exit test/*.test.mjs
node tools/verify-legacy.mjs --version 0.4.0-rc.1
```

一键完成并发布（构建、校验、提交、移动当前版本 tag 并推送）：

```sh
npm run release -- \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web"
```

使用 `--no-push` 只做本地提交和 tag 移动；使用 `--skip-tests` 跳过测试。

监听源文件变化并自动重建 legacy 产物：

```sh
npm run watch:legacy -- \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web"
```

重建后刷新 `/legacy/`；如果修改的是宿主侧 `lib/` 文件，还需要重载 Web(Legacy) 插件。

监听模式也会在 fallback UI 源文件变化时自动重建 `web-legacy/dist`。已打开的 `/legacy/` 页面会轮询 `/legacy/__version`，在产物构建或插件实例变化时自动刷新。

即使 profile 中安装的副本还停留在旧 GitHub 提交，构建器也始终使用当前仓库里的 `dsh-web-legacy` 浏览器 bundle。

加上 `--release`（或使用 `npm run watch:legacy:release -- ...`）后，每次重建还会自动校验、测试、提交、移动版本 tag 并推送。

推送后使用 `dsh plugin --profile web update dsh-web-legacy` 从 GitHub 刷新 profile 中的已安装副本；不要再使用本地 `link:` 或 `file:` 路径安装。

实现原理、降级内容和限制见 [docs/DETAIL.zh-CN.md](./docs/DETAIL.zh-CN.md)。各版本适配记录见 [docs/versions/README.md](./docs/versions/README.md)。
