# dsh-web-legacy

[English](./README.md) | 简体中文

**Web(Legacy)**：在 `/legacy/` 提供官方 DSH Web 界面，供较旧版本的 iOS 14+ WebView 使用。当前 DSH 版本的官方前端 shell 和全部客户端插件 bundle 会离线降级，因此 `/legacy/` 功能与标准 Web 端一致，产物与 DSH 版本一一对应。

仓库：<https://github.com/shaowenchen/dsh-web-legacy>

## 概览

### 插件

在 iOS 14 及以上的 Safari 或 WebView 中打开 `/legacy/`。根路径 `/` 保持标准 DSH UI；`/legacy/` 使用同一套官方 shell 和插件，只是资源被降级为兼容 Safari 14 的版本，并增加了移动端键盘适配和页内调试悬浮框。

### 工作方式

| 阶段 | 做什么 |
|---|---|
| 离线构建 | `tools/build-legacy.mjs` 读取已安装的 DSH 版本、`dsh-web-frontend/dist` 以及所有 `dsh.client` 客户端包（含 profile 已安装插件），将 JS 降到 ES2019、注入 polyfills、把 CSS 处理为 Safari 14 可用写法，并输出到 `legacy/<dsh-version>/` |
| 插件启动 | 读取正在运行的 DSH 版本（`@deepseek-ai/dsh-app-boot` 的版本），只选择 `legacy/<version>/`。版本目录缺失时打印明确警告，并在存在旧极简 UI 时回退；绝不启动 Vite/npm |
| 请求阶段 | `/legacy/` 代理宿主 index 并重写 base、polyfill 和 READY 脚本；`/legacy/plugins/` 提供预构建的 shell 插件 bundle/chunk（静态资源从宿主获取）；`/legacy/api/` 代理 HTTP/SSE；`/legacy/api/remote.mux` 代理 WebSocket。根路径 `/` 不受影响 |

## 支持版本

| DSH 版本 / Git tag | Legacy 产物 | Build ID | 包 / bundle | 说明 |
| --- | --- | --- | --- | --- |
<!-- legacy-version-rows:start -->
| `0.4.0-rc.1` | `legacy/0.4.0-rc.1/` | `dca1684ef3a7207d` | 129 / 245 | [适配记录](./docs/versions/0.4.0-rc.1.md) |
<!-- legacy-version-rows:end -->

tag 只包含源码和离线构建工具；安装后需要在本地构建对应的 `legacy/<dsh-version>/` 产物。构建到默认的 `legacy/` 目录时，会自动更新插件版本号、这里的版本汇总表、`docs/versions/README.md` 以及各版本记录里的构建元信息；使用 `--no-sync` 可跳过。同一 DSH 版本的每次更新都重新构建该版本的 `legacy/<dsh-version>/` 目录，并把同名 git tag 移到新提交；出现新的 DSH 版本时，才新建 `legacy/<new-version>/` 目录和对应 tag。构建脚本本身不会自动 commit、push 或移动 tag。

## 安装

从 GitHub 安装（默认使用 `master` 分支）：

```sh
dsh plugin --profile web add github:shaowenchen/dsh-web-legacy
```

或者安装本地目录：

```sh
dsh plugin --profile web add file:/path/to/dsh-web-legacy
```

安装后重启 `dsh web`。

需要固定插件版本时，在 GitHub 地址后追加 tag 或 commit；见[版本与共存](#版本与共存)。

仓库只包含源码和离线构建工具，`legacy/` 是构建产物，不纳入 Git。安装后需要按当前 DSH 版本构建一次：

```sh
cd <plugin-dir>/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version <dsh-version>
```

通过 `dsh plugin` 安装时，`<plugin-dir>` 通常是 `~/.dsh/profiles/web/node_modules/dsh-web-legacy`；本地安装时则是当前 checkout 目录。构建完成后重启 `dsh web`。

### 升级 / 卸载

```sh
dsh plugin --profile web update dsh-web-legacy
dsh plugin --profile web remove dsh-web-legacy
```

## 环境要求

- DSH `>=0.4.0-rc.1 <1.0.0`，Node.js `>=20`。
- iOS 14 / Safari 14 WebView；推荐 iOS 14.5+，因为 flex `gap` 在 iOS 14.0–14.4 不可用。

## 版本与共存

- **固定插件版本：** `dsh plugin` 会把参数转发给 pnpm，所以 GitHub 地址可以用 `#` 追加 git tag 或 commit：

  ```sh
  dsh plugin --profile web add github:shaowenchen/dsh-web-legacy#0.4.0-rc.1
  # 或固定到具体 commit
  dsh plugin --profile web add github:shaowenchen/dsh-web-legacy#<commit>
  ```

- **插件版本与 tag：** 插件包版本和 git tag 与适配的 DSH 版本保持一致，不带 `v` 前缀（例如 `0.4.0-rc.1`）。同一个仓库保存所有已支持版本；每个版本在 `docs/versions/<dsh-version>.md` 有独立适配记录，并在上方汇总表占一行。
- **同一版本更新：** 针对已适配 DSH 版本的所有修改都构建到原有的 `legacy/<dsh-version>/` 目录，更新后把同名 tag 移到最新提交。只有当 DSH 发布新版本（例如 `0.4.0-rc.2`）时，才新建 `legacy/<new-version>/` 目录和新的同名 tag。

- **多个 DSH 版本：** 安装时指定的版本是插件代码版本，不是 DSH 版本产物。同一个插件安装目录下可以同时保存多个 DSH 版本的产物 `legacy/<dsh-version>/`；插件启动时自动选择与当前运行 DSH 版本匹配的目录。针对每个 DSH 版本运行 `tools/build-legacy.mjs`，输出到同一个 `legacy/` 即可。
- **同一 profile 内多个插件版本：** 一个 profile 同时只能安装一个版本的 `dsh-web-legacy` 包。需要同时运行两个插件版本时，使用不同的 DSH profile（例如 `--profile web-a` 和 `--profile web-b`）或不同的 DSH 安装。
- 当前插件包版本是 `0.4.0-rc.1`，`engines.dsh` 范围是 `>=0.4.0-rc.1 <1.0.0`。

## 使用

- 打开 `http://<host>:3080/legacy/`。如果已有标准界面的 Cookie 会直接进入；否则访问 `/legacy/?token=<launch token>`，在登录页完成 token 交换后进入 `/legacy/`。
- 根路径 `/` 保持标准 DSH UI。
- 悬浮调试框默认**关闭**。在 **插件 > Web(Legacy) > 设置** 中开启 `debugOverlay`，修改后刷新 `/legacy/` 页面。
- `http://<host>:3080/?mode=legacy`（可同时带 `token=<launch token>`）会重定向到 `/legacy/`；重定向在服务端完成，token 不会在登录前丢失。`/#legacy` 和 `/#legacy/` 也会从根 index 跳转。只匹配根路径 `/`，其它路径和路由不受影响。
- 产物存放在 `legacy/<dsh-version>/`，插件启动时按 DSH 版本精确选择；同一插件目录下可以同时存在多个版本目录。

## 降级内容

- **JS**：使用 esbuild `target: es2019`（Safari 14 语法上限）；每个客户端 bundle 额外包裹 IIFE，避免拼接后 helper 名称冲突。
- **Polyfills**：`core-js/stable`（`structuredClone`、`URL.parse/canParse`、`Object.hasOwn`、`Array.at/findLast/toSorted`、`Promise.withResolvers`、`Set` 方法、`Array.fromAsync`、`RegExp.escape` 等）以及自定义补齐：`crypto.randomUUID`、`AbortSignal.any/timeout/reason/throwIfAborted`、`requestIdleCallback`、`ResizeObserverEntry.borderBoxSize/contentBoxSize`、`Response.bytes`、`Intl.Segmenter` 回退、`WeakRef`/`FinalizationRegistry` 兜底、`navigator.clipboard.writeText` 和 lookbehind-free 正则包装。
- **CSS**：为 `color-mix()` 生成前置降级颜色声明；`:focus-visible` → `:focus`；`dvh/svh/lvh` → `vh`；`inset`/逻辑属性展开为物理属性；`backdrop-filter`/`user-select`/`appearance` 补 `-webkit-` 前缀；`overflow: clip` → `hidden`。
- **无法完全修复**：flexbox `gap` 需要 iOS 14.5+；`aspect-ratio`、`@container`、`@layer`、`text-wrap` 在旧 WebView 上会降级或被忽略。`web-legacy/dist` 里的旧极简聊天前端仅在没有匹配版本产物时作为 fallback。

## 配置

| 字段 | 默认值 | 说明 |
|---|---|---|
| `legacyDir` | `<package>/legacy`（或 `DSH_WEB_LEGACY_DIR`） | 版本化降级产物根目录 |
| `route` | `/legacy` | 旧版路由前缀；其下固定使用 `route + '/plugins'` 与 `route + '/api'` |
| `apiBase` | 空（自动使用本机 DSH 监听地址） | API、index 和插件资源转发的上游地址 |
| `apiPrefix` | `/api` | 上游 API 前缀 |
| `preserveHost` | `true` | 转发时保留 Host（转发到同一 DSH 时必须保留） |
| `tlsInsecure` | `false` | 显式 HTTPS 上游是否跳过证书校验 |
| `debugOverlay` | `false` | 在 `/legacy/` 页面显示悬浮调试框；在 **插件 > Web(Legacy) > 设置** 中切换 |
| `distDir` | `<package>/web-legacy/dist` | 仅旧极简 UI fallback 使用 |

## 重新构建 / 适配新 DSH 版本

针对当前安装的 DSH 版本重新生成产物并校验：

```sh
cd <plugin-dir>/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version <dsh-version>
```

- `--dsh-install` 指向已安装的 `@deepseek-ai/dsh` 包目录（默认取 `DSH_INSTALL_DIR`）。
- `--profile-dir` 扫描 profile 中已安装的客户端插件（如 `~/.dsh/profiles/web`），可省略。
- 产物输出到 `--out/<dsh-version>/`；不同版本可以在同一个 `--out` 下并存。
- 同一版本更新时继续使用该版本已有的产物目录；只有适配的 DSH 版本变化（例如 `0.4.0-rc.2`）时才新增目录和同名 tag。
- 当 `--out` 是插件默认的 `legacy/` 目录时，构建器会自动更新 `package.json` 版本、README 版本汇总表、`docs/versions` 索引和各版本记录的构建元信息；使用 `--no-sync` 可跳过。
- 新版本如果缺少 API 或语法支持，修改 `tools/polyfills.js` 或 `tools/transform.mjs`；`tools/verify-legacy.mjs` 会先拦截语法问题。
- 各版本适配改动记录（每个版本一个文件）：[docs/versions/README.md](./docs/versions/README.md)。

## 验证

```sh
cd <plugin-dir>
node --test --test-force-exit test/*.test.mjs
node tools/verify-legacy.mjs --version 0.4.0-rc.1
```

- 单测覆盖版本选择/版本不匹配警告、官方 index 重写（base/polyfill/READY）、`/legacy/plugins` combo/chunk/资源代理、`/legacy/api` 代理、旧 fallback 行为、SSE 不缓冲以及 WebSocket 升级。
- Safari 14 模拟：页面加载前删除不可用 API 后，界面仍能启动，polyfill 会恢复这些能力。
- 真机调试通过页内调试悬浮框和 `viewportState` / 错误报告完成。

## 目录结构

```
dsh-web-legacy/
├── client.js               # 插件页面中的 debugOverlay 设置表单
├── lib/index.js            # 插件入口：版本探测、产物选择、路由和 fallback
├── lib/legacy.js           # /legacy index 重写、bundle 托管、资源代理
├── lib/proxy.js            # /legacy/api HTTP/SSE + WebSocket mux 代理
├── lib/static.js           # 旧极简 UI 静态托管（fallback）
├── lib/viewport.js         # iOS 14 / iPadOS 键盘视口适配
├── lib/debug-overlay.js    # 页内调试悬浮框和错误报告
├── assets/login.html       # 无 Cookie 时的登录页；完成 token 交换后进入 /legacy/
├── legacy/<dsh-version>/   # 生成的离线产物（不纳入 Git）
├── tools/
│   ├── build-legacy.mjs    # 离线构建器
│   ├── transform.mjs       # JS/CSS 降级规则
│   ├── polyfills.js        # core-js + 自定义 polyfill 入口
│   └── verify-legacy.mjs   # 产物完整性 + 语法校验
├── web-legacy/             # 旧极简前端（仅 fallback）
├── docs/versions/          # 各版本适配记录
└── test/                   # node:test 测试
```

## 已知限制

- 构建后新安装或启用的客户端插件不会自动进入已有产物；需要重新运行 `build-legacy.mjs` 并重新加载/重启 DSH，否则 `/legacy/plugins` 会返回 `legacy bundle not prepared`。
- 新 DSH 版本可能引入无法在 iOS 14 运行的浏览器能力；需要时扩展 `tools/polyfills.js` / `tools/transform.mjs`。
- 登录依赖根路径的 `/?token=` 交换；如果前面有会剥离前缀的反向代理，请先在标准界面登录。
- 在键盘不会更新 `visualViewport.height` 的 iPadOS Safari 上，键盘适配会使用基于焦点的估算，并在失焦/轮询时恢复；可能出现轻微延迟或额外留白。
