# dsh-web-legacy

[English](./README.en.md) | 简体中文

在 `/legacy/` 提供 **iOS 14 / Safari 14 可用的 DSH 官方 Web 界面**。它不是手写简化版，而是把**当前 DSH 版本**的官方前端产物（shell + 全部客户端插件 bundle）离线降级编译后由插件托管，因此功能与标准 Web 端一致，并且产物与 DSH 版本一一对应。

## 工作方式

| 阶段 | 做什么 |
|---|---|
| 离线构建 | `tools/build-legacy.mjs` 读取已安装的 DSH 版本、`dsh-web-frontend/dist` 以及所有 `dsh.client` 客户端包（含 profile 已安装插件），把 JS 降级到 ES2019 并注入 polyfills，把 CSS 处理为 Safari 14 可用的回退写法，输出到 `legacy/<dsh-version>/` |
| 插件启动 | 读取正在运行的 DSH 版本（`@deepseek-ai/dsh-app-boot` 的版本）；只加载 `legacy/<version>/`。没有对应版本时打印明确警告并回退到旧极简 UI（若存在）；再没有则跳过路由。绝不启动 Vite/npm |
| 运行请求 | `/legacy/` 转发宿主根 index 并重写 base/polyfill/READY 脚本；`/legacy/plugins/` 提供预构建的 shell 插件 bundle/chunks（静态资源回源）；`/legacy/api/` 代理 HTTP/SSE；`/legacy/api/remote.mux` 代理 WebSocket。根路径 `/` 不被占用 |

`/legacy/` 跑的就是官方 DSH Web 客户端（同一份 shell 和客户端插件），会话、工作区、设置、模型选择、插件管理、文件/终端等功能与 `/` 一致；区别只在 URL 前缀和降级产物。

## 降级内容

- JS：`esbuild` 输出 `target: es2019`（Safari 14 支持的语法上限；避开 `??=`、`||=`、`&&=`、class static block、可选链/空值合并等新语法）；每个客户端 bundle 额外包裹 IIFE，避免降级 helper 在拼接脚本中互相污染。
- Polyfills（`assets/legacy-polyfills.js`，加载在所有 boot 脚本之前）：`core-js/stable`（`structuredClone`、`URL.parse/canParse`、`Object.hasOwn`、`Array.at/findLast/toSorted`、`Promise.withResolvers`、`Set` 方法、`Array.fromAsync`、`RegExp.escape` 等）+ 自定义补齐：`crypto.randomUUID`、`AbortSignal.any/timeout`、`requestIdleCallback`、`Intl.Segmenter`（grapheme/word 回退）、`WeakRef`/`FinalizationRegistry` 兜底、`navigator.clipboard.writeText` 回退。
- CSS：为 `color-mix()` 生成前置降级颜色声明；`:focus-visible` → `:focus`；`dvh/svh/lvh` → `vh`；`inset` / `margin-inline` 等逻辑属性展开为物理属性；`backdrop-filter`/`user-select`/`appearance` 补 `-webkit-` 前缀；`overflow: clip` → `hidden`。
- 仍无法完整降级：flexbox `gap` 需要 iOS 14.5+（Safari 14.1）；`aspect-ratio`、`@container`、`@layer`、`text-wrap` 等在旧系统上按浏览器能力降级/忽略，建议 iOS 14.5 及以上使用。
- 安装说明里保留了旧的极简聊天前端 `web-legacy/dist`，仅作为没有匹配版本产物时的回退，不再是对等功能实现。

## 多版本一一对应

- 产物按精确 DSH 版本存放在 `legacy/<dsh-version>/`；插件启动时只选择与当前运行版本匹配的目录。
- 同一插件目录可以同时存放多个 DSH 版本产物（例如 `legacy/0.4.0-rc.1/`、`legacy/0.4.0/`），升级/回退 DSH 时自动匹配。
- 本地为 **0.4.0-rc.1** 构建时会生成 127 个客户端包、243 个 bundle（含本机 profile 中已安装的插件）。`legacy/` 产物是构建输出，不纳入 Git；克隆后需运行 `tools/build-legacy.mjs` 生成。
- 各版本适配改动记录（每个版本一个文件）：[docs/versions/README.md](./docs/versions/README.md)。

## 目录结构

```
dsh-web-legacy/
├── lib/index.js            # 插件入口：版本探测、产物选择、路由注册、fallback
├── lib/legacy.js           # /legacy index 重写、bundle 托管、资源回源
├── lib/proxy.js            # /legacy/api HTTP/SSE + WebSocket mux 代理
├── lib/static.js           # 旧极简 UI 的静态托管（fallback）
├── assets/login.html       # 无 Cookie 时的登录页（token 交换后进入 /legacy/）
├── legacy/<dsh-version>/   # 离线降级产物（shell/、plugins/、manifest.json）
├── tools/
│   ├── build-legacy.mjs    # 离线构建器
│   ├── transform.mjs       # JS/CSS 降级规则
│   ├── polyfills.js        # core-js + 自定义 polyfill 入口
│   └── verify-legacy.mjs   # 产物完整性 + ES2020 语法校验
├── web-legacy/             # 旧极简前端（仅 fallback）
└── test/                   # node:test 测试
```

## 离线构建 / 更新版本

```bash
cd /home/shaowenchen/Code/dsh-web-legacy/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$DSH_INSTALL_DIR" \
  --profile-dir "$DSH_PROFILE_DIR" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version 0.4.0-rc.1
```

- `--dsh-install` 指向已安装的 `@deepseek-ai/dsh` 包目录（默认读 `DSH_INSTALL_DIR`）。
- `--profile-dir` 扫描 profile 已安装的客户端插件（如 `~/.dsh/profiles/web`），可省略。
- 产物写入 `--out/<dsh-version>/`；在同一 `--out` 下多次执行不同版本即可共存。

## 安装与使用

- 本机 profile：`dsh-web-legacy` 已加入当前 `web` profile。也可以手动 **Plugins → Add plugin** 选择本目录。
- 其它环境部署：把本插件作为 DSH 插件安装，并确保同目录下存在匹配的 `legacy/<dsh-version>/` 产物即可。
- 访问：`http://<host>:3080/legacy/`。如果已有标准界面 Cookie 直接进入；否则 `/legacy/?token=<启动日志 token>` 会显示登录页并自动完成 token 交换后进入 `/legacy/`。
- 根路径 `/` 仍是标准 DSH 界面。

## 配置

| 字段 | 默认值 | 说明 |
|---|---|---|
| `legacyDir` | 插件包下 `legacy/`（或 `DSH_WEB_LEGACY_DIR`） | 版本化降级产物根目录 |
| `route` | `/legacy` | 旧版路由前缀；其下固定使用 `route + '/plugins'` 与 `route + '/api'` |
| `apiBase` | 空（自动本机 DSH 监听地址） | 上游地址；门户/桥接端口等 |
| `apiPrefix` | `/api` | 上游 API 前缀 |
| `preserveHost` | `true` | 转发时保留 Host（转发到同一 DSH 时必须保留） |
| `tlsInsecure` | `false` | 显式 https 上游是否跳过证书校验 |
| `distDir` | 插件包下 `web-legacy/dist` | 仅旧极简 UI fallback 使用 |

## 验证

```bash
cd /home/shaowenchen/Code/dsh-web-legacy
node --test --test-force-exit test/*.test.mjs       # 12 项通过
node tools/verify-legacy.mjs --version 0.4.0-rc.1   # 产物校验通过
```

- 单测覆盖：版本选择/版本不匹配警告、官方 index 重写（base/polyfill/READY）、`/legacy/plugins` combo/chunk/资源回源、`/legacy/api` 代理、旧 fallback 行为、SSE 不攒包、WebSocket 升级。
- 真实运行：在隔离的真实 DSH 0.4.0-rc.1 + 本机已登录 Headless Chrome 中打开 `/legacy/`，官方界面完整启动（会话列表、工作区、模型选择、Plugins 页面均正常），控制台无异常、无失败请求；所有 API 请求经 `/legacy/api/*` 转发成功。
- Safari 14 模拟：在页面加载前删除 `Object.hasOwn`、`Array.prototype.at/findLast/toSorted`、`Promise.withResolvers`、`replaceAll`、`URL.parse/canParse`、`structuredClone`、`crypto.randomUUID`、`AbortSignal.any/timeout`、`requestIdleCallback`、`Intl.Segmenter`、`WeakRef`、`navigator.clipboard` 等能力后，页面仍完整启动且这些能力均被 polyfill 恢复，无异常。
- 说明：没有真实 iOS 14 设备可运行；JS 已按 ES2019 输出并做语法校验，CSS 做了上述回退，但 iOS 14.0–14.4 的 flex `gap` 等残留 CSS 能力不在 JS 可修复范围内，实际移动端验收建议用 iOS 14.5+ 真机。

## 已知限制

- 运行时新安装/启用的客户端插件不会自动包含进既有产物；安装后需要重新执行 `build-legacy.mjs` 并重新加载/重启 DSH，否则 `/legacy/plugins` 会回报 `legacy bundle not prepared`。
- 极少数新 DSH 版本若引入无法在 iOS 14 运行的浏览器能力（如新的系统级 API/CSS），需要扩展 `tools/polyfills.js` / `tools/transform.mjs`；`verify-legacy.mjs` 会先拦截残留语法。
- 登录页依赖根路径 `/?token=` 的 Cookie 交换；若部署在剥离前缀的反代后，请先在标准界面登录再访问 `/legacy/`。
- 插件管理页的客户端代码热更新在旧 WebView 上仍可用，但新插件的浏览器 bundle 仍需重新构建后才能加载。
