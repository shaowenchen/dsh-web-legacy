# Web(Legacy) 版本适配记录

每个已适配的 DSH 版本记录在对应版本目录的 `README.md` 中；对应的插件版本和 git tag 也使用同一个 DSH 版本号（不带 `v` 前缀）：

| DSH 版本 / Git tag | 适配记录 |
| --- | --- |
<!-- legacy-version-rows:start -->
| `0.4.0-rc.1` | [0.4.0-rc.1/README.md](../../0.4.0-rc.1/README.md) |
<!-- legacy-version-rows:end -->

## 同版本更新与 tag 规则

- 同一个 DSH 版本的所有改动都构建到仓库根目录的 `<version>/` 目录，不新建额外目录。
- 每次更新完成后提交改动，并把对应的 `<version>` tag 强制移动到最新提交（例如当前 `0.4.0-rc.1`）。
- 只有当 DSH 发布新版本（例如 `0.4.0-rc.2`）时，才新建 `0.4.0-rc.2/` 目录和同名的 `0.4.0-rc.2` tag。
- 推送到 `master` 后，GitHub Actions `Update version tags` 会自动移动对应版本目录的 tag；只改公共文件时移动 `package.json` 当前版本对应的 tag。也可以在 Actions 页面手动运行，并指定版本或留空同步全部版本目录。

## 新增或升级 DSH 版本

1. 安装或升级本机 DSH。
2. 构建该版本的 legacy 产物：

```bash
cd /home/shaowenchen/Code/dsh-web-legacy/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/.."
node verify-legacy.mjs --version <新的 DSH 版本号>
```

开发阶段可以使用 `--watch` 监听源文件变化并自动重建：

```bash
cd /home/shaowenchen/Code/dsh-web-legacy/tools
node build-legacy.mjs --watch \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web"
```

如果需要每次重建后自动校验、提交、移动 tag 并推送，加上 `--release`。

3. 运行插件测试：

```bash
cd /home/shaowenchen/Code/dsh-web-legacy
node --test --test-force-exit test/*.test.mjs
```

4. 构建脚本会自动更新 `package.json` 的 version、README 版本汇总表、`docs/versions/README.md` 和 `<version>/README.md` 的构建元信息（使用 `--no-sync` 可跳过）。补充 `<version>/README.md` 中本版本实际新增或调整的适配内容。
5. 重新加载插件或重启 DSH，并在真机上重新打开 `/legacy/` 验证。
6. 提交这些改动，并创建或更新与 DSH 版本同名的 git tag（不带 `v` 前缀）。同一版本更新时复用原目录并移动原 tag；只有 DSH 版本变化时才新建目录和 tag。也可以直接运行 `npm run release -- --dsh-install ... --profile-dir ...` 自动完成构建、校验、提交、移动 tag 和推送。

如果新版本发现语法/API 缺口：

- 语法、正则、CSS：`tools/transform.mjs`
- 运行时 API：`tools/polyfills.js`
- 产物完整性检查：`tools/verify-legacy.mjs`

## 单版本记录模板

````md
# DSH `x.y.z` 适配记录

- 适配时间：
- 产物目录：`x.y.z/`
- buildId：
- target：`ios14-safari14`
- 构建规模：<n> 个客户端包，<n> 个 bundle

## 本版本适配改动

- ...

## 验证

- ...

## 已知限制

- ...

## 构建与校验

```bash
node tools/build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/.."
node tools/verify-legacy.mjs --version x.y.z
```
````
