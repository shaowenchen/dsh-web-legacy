# Web(Legacy)（与 DSH 版本一一对应）

在 `/legacy/` 提供该 DSH 版本的**官方 Web 界面**，供 iOS 14 / Safari 14 等旧版 WebView 使用；功能与标准 Web 端一致。

## 工作方式

- **离线构建**：`tools/build-legacy.mjs` 读取已安装 DSH 的版本、`dsh-web-frontend/dist` 和所有 `dsh.client` 客户端包，把 JS 降到 ES2019、CSS 做旧浏览器回退，写入 `legacy/<dsh-version>/`。每个客户端 bundle 用 IIFE 隔离，避免同页拼接时 helper 名称冲突。
- **启动**：插件只按运行中的 DSH 版本加载对应 `legacy/<version>/`。缺产物时打印明确警告并回退到旧极简界面；绝不启动 Vite/npm。
- **请求**：`/legacy/` 转发宿主根 index 并重写 base、注入 polyfill、修复 boot-ready 脚本；`/legacy/plugins/` 提供预构建 bundle/chunks 并回源静态资源；`/legacy/api/` 代理 HTTP/SSE，`/legacy/api/remote.mux` 代理 WebSocket。根路径 `/` 不受影响。悬浮调试框默认关闭，仅在插件配置 `debugOverlay`（插件 > Web(Legacy) > 设置）开启时注入。

## Polyfill 与 CSS 回退

JS 使用 `esbuild` 输出 ES2019；加载 `core-js/stable` 并补齐 `crypto.randomUUID`、`AbortSignal.any/timeout`、`requestIdleCallback`、`Intl.Segmenter`、`WeakRef`/`FinalizationRegistry`、`navigator.clipboard.writeText`。CSS 为 `color-mix()` 提供前置降级颜色、`:focus-visible`→`:focus`、`dvh`→`vh`、逻辑属性/`inset` 展开、`-webkit-` 前缀、`overflow: clip`→`hidden`。flex `gap` 需要 iOS 14.5+；`aspect-ratio`、`@container` 等在旧系统上自然降级。

## 多版本

产物目录为 `legacy/<dsh-version>/`，可同时存在多个版本；插件启动时按版本精确选择。针对每个 DSH 版本运行 `tools/build-legacy.mjs` 即可生成或刷新对应目录。

## 使用与限制

已有标准界面 Cookie 时直接打开 `/legacy/`；否则访问 `/legacy/?token=<token>` 通过登录页完成 token 交换。`/?mode=legacy`（以及 `/#legacy`）会把根入口重定向到 `/legacy/`，根路径 `/` 和其它路由保持不变；带 token 时由服务端重定向到 `/legacy/?token=<token>`。运行时新装的客户端插件需要重新运行 `build-legacy.mjs` 才会进入产物；缺失的 bundle 会返回 `legacy bundle not prepared`。没有匹配版本产物时回退到旧极简聊天界面（如存在）。登录依赖根路径 `/?token=`；前缀反代环境请先在标准界面登录。

各版本适配改动记录（每个版本一个文件）：[versions/README.md](./versions/README.md)。
