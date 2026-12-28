# DSH `0.4.0-rc.1` 适配记录

- 适配时间：2026-12-27 ~ 2026-12-28
- 插件版本 / Git tag：`0.4.0-rc.1`
- 产物目录：`0.4.0-rc.1/`
- buildId：`90604de99755bc47`
- target：`ios14-safari14`
- 生成时间：`2026-12-28T07:27:52.788Z`
- 构建规模：129 个客户端包，245 个 bundle，shell 15 个文件（其中 2 个被转换）
- 当前内联脚本 ID：`9e7edd3f`

## 本版本适配改动

### 构建与语法降级

- JS 使用 esbuild `target: es2019`（Safari 14 语法上限）；每个客户端 bundle 额外包裹 IIFE，避免拼接后 helper 名称冲突；跳过 `client.node.js`。
- 将 `dsh-client-ui-primitives` 中的正则 lookbehind `(?<=` / `(?<!` 改写成 `globalThis.__dshLegacyRegex(...)` 兼容包装，并修正 `index` 与捕获组。
- CSS 增加 Safari 14 回退：
  - `color-mix()` 前置降级颜色
  - `:focus-visible` → `:focus`
  - `dvh/svh/lvh` → `vh`
  - `inset` / `margin-inline` / `padding-inline` 等逻辑属性展开
  - `backdrop-filter` / `user-select` / `appearance` 补 `-webkit-` 前缀
  - `overflow: clip` → `hidden`
- `tools/verify-legacy.mjs` 校验 manifest、产物完整性、ES2020 语法边界和残留 lookbehind。

### Polyfills

在 `core-js/stable` 基础上，[tools/polyfills.js](../../tools/polyfills.js) 补充了：

- `crypto.randomUUID`
- `AbortSignal.any`、`AbortSignal.timeout`、`AbortSignal.abort`
- `AbortSignal.prototype.reason`、`AbortSignal.prototype.throwIfAborted`
- `AbortController.prototype.abort(reason)` 保存 reason
- `requestIdleCallback`
- `ResizeObserverEntry.borderBoxSize`、`contentBoxSize`、`devicePixelContentBoxSize`
- `Response.prototype.bytes`
- `WeakRef` / `FinalizationRegistry` 兜底
- `Intl.Segmenter` 的 grapheme / word / sentence 回退
- `navigator.clipboard.writeText` 回退
- lookbehind-free 正则包装 `globalThis.__dshLegacyRegex`

其中本版本实际遇到的主要缺口：

- `AbortSignal.prototype.throwIfAborted` / `reason` / `AbortSignal.abort`：DSH 客户端连接、Gateway 和会话控制器会直接调用，Safari 14 缺失时连接反复重试。
- `ResizeObserverEntry.borderBoxSize` / `contentBoxSize`：聊天布局挂载时读取，缺失会导致界面挂载失败。
- `Response.prototype.bytes`：PDF 预览读取响应体时使用。
- lookbehind 正则：模块解析阶段会直接报错。

### `/legacy/` 运行时

- 通过本机 DSH 获取官方 index，重写 `<base href="/legacy/">`，注入 polyfills、键盘适配脚本和可选的调试悬浮框。
- 移除会触发匿名 401 的 `<link rel="manifest">`。
- 将 boot graph、模块 URL 的 `rev` 和 shell 资源 `?v` 改为当前 artifact `buildId`；每次请求动态读取 `manifest.json`，重建后自动切换缓存 URL。
- `/legacy/plugins/` 提供预构建的 bundle、chunk 和静态资源回源；`/legacy/api/` 代理 HTTP/SSE；`/legacy/api/remote.mux` 代理 WebSocket。
- 根路径 `/` 保持标准 DSH UI 不变。
- 内联脚本根据 viewport/debug 脚本内容计算 `scriptId`，写入调试报告。

### iPadOS 键盘适配

- 新增 [lib/viewport.js](../../lib/viewport.js)：
  - 记录基准高度，跟踪 `visualViewport.height`、`offsetTop` 和焦点状态。
  - 可视高度比基准高度小超过 150px 时，把 `#root` 固定到可视区域。
  - 固定期间每 250ms 检查一次高度；输入框失焦超过 400ms 后强制恢复，即使 `visualViewport.height` 仍停留在旧值。
  - 恢复时重置页面滚动偏移。
  - 在 iOS 14 上，如果视口高度完全不变，使用基于输入框焦点的回退方案，按屏幕短边估算键盘高度。
  - 调试报告输出 `viewportState`，包含 `keyboardSeen`、`keyboardIgnored`、`baselineHeight`、`minSnapshot` 等。

### 调试悬浮框

- 新增 [lib/debug-overlay.js](../../lib/debug-overlay.js)：
  - 默认关闭；在插件配置 `debugOverlay` 中开启，修改后刷新 legacy 页面生效。
  - 新增 [client.js](../../client.js) 注册插件设置页，可在 **插件 > Web(Legacy) > 设置** 中切换该开关。
  - 悬浮框样式与交互对齐 `dsh-tasks` 悬浮面板：胶囊/圆形 FAB、数量徽标、圆角卡片、可拖拽标题栏，复制/清空/固定/收起操作位于标题栏右上角图标按钮，默认位于任务悬浮按钮上方。
  - 未固定时展开 10 秒后自动最小化；固定图标可保持展开并记住状态。
  - 面板信息按行对齐：`DSH` / `Build` / `Script` / `URL` 各占一行，每条错误按 `Time` / `Type` / `Message` 分行对齐。
  - 右下角可拖拽的 bug 图标，默认折叠、记住位置、展开时右对齐。
  - 图标按钮的标题/无障碍标签：`Copy`、`Clear`、`Pin open`、`Collapse`；Copy 成功后自动折叠。
  - 捕获 JS 错误、未处理 Promise 拒绝、资源加载失败、`console.error`、fetch 失败和 WebSocket 异常。
  - 页面处于后台或离线时忽略 WebSocket `1006` 关闭，避免移动端切换应用或网络切换产生误报。
  - 过滤侧边栏会话释放竞态和正常 `AbortError` 请求取消。
  - 报告包含 URL（token 脱敏）、UA、DSH 版本、buildId、scriptId、viewportState、错误信息和堆栈。

### 根入口参数

- 新增 `?mode=legacy` 根路径入口：`/?mode=legacy` 在服务端重定向到 `/legacy/`，带 `token` 时保留为 `/legacy/?token=<token>`，不影响不带该参数的 `/` 和其它路由。
- 根 index 注入脚本在原有 `#legacy` / `#legacy/` 之外也识别 `?mode=legacy`，作为服务端拦截失效时的兜底。

### 插件展示信息

- 插件标题（中英文）：`Web(Legacy)`
- 英文描述：`Compatible with older iOS 14+ WebViews; serves the official DSH Web UI at /legacy/.`
- 中文描述：`兼容低版本 iOS 14+ WebView，在 /legacy/ 提供 DSH 官方 Web 界面。`

## 验证

- `node tools/verify-legacy.mjs --version 0.4.0-rc.1` 通过。
- 插件测试 13/13 通过。
- Headless Chrome 模拟 Safari 14 缺失 API 后，官方 UI 可启动、API 正常、WebSocket 正常。
- 真机 iPadOS 14.4.2 / Safari 14.0.3：已能加载官方 UI 和会话；键盘遮挡与收起恢复逻辑仍需在真机复核。
- 调试报告显示该设备上键盘弹出时 `visualViewport.height` 有时不变化，因此保留焦点回退和轮询恢复逻辑。

## 已知限制

- iOS 14.0–14.4 不支持 flexbox `gap`，CSS 无法补；建议 iOS 14.5+。
- 如果 Safari 完全不更新 `visualViewport.height` / `innerHeight`，网页端无法直接判断键盘是否收起，只能依赖焦点变化、轮询和估算高度；这种情况下恢复可能比原生键盘动画略有延迟。
- 运行时新安装的客户端插件需要重新执行离线构建才会进入产物。
- 独立容器部署仓库 `dsh-web` 已移除，本机插件不再依赖它。

## 构建与校验

```bash
cd /home/shaowenchen/Code/dsh-web-legacy/tools
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/.."
node verify-legacy.mjs --version 0.4.0-rc.1
```

```bash
cd /home/shaowenchen/Code/dsh-web-legacy
node --test --test-force-exit test/*.test.mjs
```
