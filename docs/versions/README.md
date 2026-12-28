# Web(Legacy) 版本适配记录

每个已适配的 DSH 版本单独记录为一个文件，文件名与 DSH 版本一致；对应的插件版本和 git tag 也使用同一个 DSH 版本号（不带 `v` 前缀）：

| DSH 版本 / Git tag | 适配记录 |
| --- | --- |
| `0.4.0-rc.1` | [0.4.0-rc.1.md](./0.4.0-rc.1.md) |

## 新增或升级 DSH 版本

1. 安装或升级本机 DSH。
2. 构建该版本的 legacy 产物：

```bash
cd /home/shaowenchen/Code/dsh-web-legacy/tools
npm ci
node build-legacy.mjs \
  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \
  --profile-dir "$HOME/.dsh/profiles/web" \
  --out "$PWD/../legacy"
node verify-legacy.mjs --version <新的 DSH 版本号>
```

3. 运行插件测试：

```bash
cd /home/shaowenchen/Code/dsh-web-legacy
node --test --test-force-exit test/*.test.mjs
```

4. 重新加载插件或重启 DSH，并在真机上重新打开 `/legacy/` 验证。
5. 新增 `docs/versions/<新的 DSH 版本>.md`，记录该版本实际新增或调整的适配内容。

如果新版本发现语法/API 缺口：

- 语法、正则、CSS：`tools/transform.mjs`
- 运行时 API：`tools/polyfills.js`
- 产物完整性检查：`tools/verify-legacy.mjs`

## 单版本记录模板

````md
# DSH `x.y.z` 适配记录

- 适配时间：
- 产物目录：`legacy/x.y.z/`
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
  --out "$PWD/../legacy"
node tools/verify-legacy.mjs --version x.y.z
```
````
