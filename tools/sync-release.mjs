// Synchronize release metadata from the versioned <dsh-version>/
// artifacts: package.json version, README version tables, the docs/versions
// index, and each per-version record's build metadata.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { legacyDebugOverlayScript } from '../lib/debug-overlay.js'
import { legacyViewportScript } from '../lib/viewport.js'

const ROW_START = '<!-- legacy-version-rows:start -->'
const ROW_END = '<!-- legacy-version-rows:end -->'
const INSTALL_START = '<!-- legacy-install-rows:start -->'
const INSTALL_END = '<!-- legacy-install-rows:end -->'

function parseVersion(version) {
  const text = String(version || '').trim().replace(/^v/i, '')
  const dash = text.indexOf('-')
  const coreText = dash === -1 ? text : text.slice(0, dash)
  const core = coreText.split('.').map((part) => {
    const value = parseInt(part, 10)
    return Number.isFinite(value) ? value : 0
  })
  const pre = dash === -1 ? [] : text.slice(dash + 1).split('.')
  return { core, pre }
}

export function compareDshVersions(a, b) {
  const pa = parseVersion(a)
  const pb = parseVersion(b)
  for (let i = 0; i < 3; i++) {
    const diff = (pa.core[i] || 0) - (pb.core[i] || 0)
    if (diff !== 0) return diff
  }
  if (pa.pre.length === 0 && pb.pre.length === 0) return 0
  if (pa.pre.length === 0) return 1
  if (pb.pre.length === 0) return -1
  const length = Math.max(pa.pre.length, pb.pre.length)
  for (let i = 0; i < length; i++) {
    const x = pa.pre[i]
    const y = pb.pre[i]
    if (x === undefined) return -1
    if (y === undefined) return 1
    const xNumeric = /^\d+$/.test(x)
    const yNumeric = /^\d+$/.test(y)
    if (xNumeric && yNumeric) {
      const diff = Number(x) - Number(y)
      if (diff !== 0) return diff
    } else if (xNumeric !== yNumeric) {
      return xNumeric ? -1 : 1
    } else if (x !== y) {
      return x < y ? -1 : 1
    }
  }
  return 0
}

export function listLegacyArtifacts(outRoot) {
  if (!existsSync(outRoot)) return []
  const artifacts = []
  for (const entry of readdirSync(outRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const manifestPath = join(outRoot, entry.name, 'manifest.json')
    if (!existsSync(manifestPath)) continue
    let manifest
    try { manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) } catch (error) { continue }
    const version = typeof manifest.dshVersion === 'string' && manifest.dshVersion ? manifest.dshVersion : entry.name
    artifacts.push({ version, manifest })
  }
  artifacts.sort((a, b) => compareDshVersions(b.version, a.version))
  return artifacts
}

function statsText(manifest) {
  const stats = manifest.stats || {}
  const shell = `shell ${stats.shellFiles || 0} 个文件（其中 ${stats.shellTransformed || 0} 个被转换）`
  return `${stats.pluginPackages || 0} 个客户端包，${stats.pluginFiles || 0} 个 bundle，${shell}`
}

function scriptIdFor(version, buildId) {
  const debugConfig = { route: '/legacy', buildId: buildId || '', version: version || '' }
  const viewportScript = legacyViewportScript().replace(/<\/script/gi, '<\\/script')
  return createHash('sha256')
    .update(viewportScript)
    .update(legacyDebugOverlayScript(debugConfig))
    .digest('hex')
    .slice(0, 8)
}

function replaceRows(file, rows, startMarker = ROW_START, endMarker = ROW_END) {
  if (!existsSync(file)) return false
  const text = readFileSync(file, 'utf8')
  const start = text.indexOf(startMarker)
  const end = text.indexOf(endMarker)
  if (start === -1 || end === -1 || end < start) return false
  const next = text.slice(0, start + startMarker.length) + '\n' + rows.join('\n') + '\n' + text.slice(end)
  if (next === text) return false
  writeFileSync(file, next)
  return true
}

function setLine(text, prefix, nextLine) {
  const lines = text.split('\n')
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith(prefix)) {
      lines[i] = nextLine
      return lines.join('\n')
    }
  }
  return text
}

function ensureVersionDoc(packageRoot, artifact) {
  const { version, manifest } = artifact
  const dir = join(packageRoot, version)
  mkdirSync(dir, { recursive: true })
  const file = join(dir, 'README.md')
  const buildId = manifest.buildId || ''
  const target = manifest.target || 'ios14-safari14'
  const generatedAt = manifest.generatedAt || ''
  const scriptId = scriptIdFor(version, buildId)
  if (!existsSync(file)) {
    const today = new Date().toISOString().slice(0, 10)
    const commands = [
      '```bash',
      'cd tools',
      'node build-legacy.mjs \\',
      '  --dsh-install "$(npm root -g)/@deepseek-ai/dsh" \\',
      '  --profile-dir "$HOME/.dsh/profiles/web" \\',
      '  --out "$PWD/.."',
      'node verify-legacy.mjs --version ' + version,
      '```',
    ].join('\n')
    const content = [
      '# DSH `' + version + '` 适配记录',
      '',
      '- 适配时间：' + today,
      '- 插件版本 / Git tag：`' + version + '`',
      '- 产物目录：`' + version + '/`',
      '- buildId：`' + buildId + '`',
      '- target：`' + target + '`',
      '- 生成时间：`' + generatedAt + '`',
      '- 构建规模：' + statsText(manifest),
      '- 当前内联脚本 ID：`' + scriptId + '`',
      '',
      '## 本版本适配改动',
      '',
      '- 待补充。',
      '',
      '## 验证',
      '',
      '- 待补充。',
      '',
      '## 已知限制',
      '',
      '- 待补充。',
      '',
      '## 构建与校验',
      '',
      commands,
      '',
    ].join('\n')
    writeFileSync(file, content)
    return true
  }
  const text = readFileSync(file, 'utf8')
  let next = text
  next = setLine(next, '- 插件版本 / Git tag：', '- 插件版本 / Git tag：`' + version + '`')
  next = setLine(next, '- 产物目录：', '- 产物目录：`' + version + '/`')
  next = setLine(next, '- buildId：', '- buildId：`' + buildId + '`')
  next = setLine(next, '- target：', '- target：`' + target + '`')
  next = setLine(next, '- 生成时间：', '- 生成时间：`' + generatedAt + '`')
  next = setLine(next, '- 构建规模：', '- 构建规模：' + statsText(manifest))
  next = setLine(next, '- 当前内联脚本 ID：', '- 当前内联脚本 ID：`' + scriptId + '`')
  if (next === text) return false
  writeFileSync(file, next)
  return true
}

export function syncReleaseMetadata({ outRoot, packageRoot, currentVersion = '', log = () => {} }) {
  const artifacts = listLegacyArtifacts(resolve(outRoot))
  if (artifacts.length === 0) return null
  const latest = artifacts[0].version
  const releaseVersion = currentVersion && artifacts.some((artifact) => artifact.version === currentVersion)
    ? currentVersion
    : latest

  const pkgPath = join(packageRoot, 'package.json')
  const pkgText = readFileSync(pkgPath, 'utf8')
  const pkg = JSON.parse(pkgText)
  let pkgChanged = false
  if (pkg.version !== releaseVersion) {
    pkg.version = releaseVersion
    pkgChanged = true
    log('package version -> ' + releaseVersion)
  }
  const versionEntry = /^\d+\.\d+\.\d+(?:-[^/]+)?\/$/
  const currentFiles = Array.isArray(pkg.files) ? pkg.files : []
  const baseFiles = currentFiles.filter((entry) => !versionEntry.test(entry))
  const versionFiles = artifacts.map((artifact) => artifact.version + '/')
  const assetsIndex = baseFiles.indexOf('assets/')
  const nextFiles = assetsIndex === -1
    ? [...baseFiles, ...versionFiles]
    : [...baseFiles.slice(0, assetsIndex + 1), ...versionFiles, ...baseFiles.slice(assetsIndex + 1)]
  if (JSON.stringify(currentFiles) !== JSON.stringify(nextFiles)) {
    pkg.files = nextFiles
    pkgChanged = true
    log('package files -> ' + versionFiles.join(', '))
  }
  if (pkgChanged) writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n')

  const zhRows = artifacts.map((artifact) => {
    return `| \`${artifact.version}\` | \`${artifact.version}\` | \`${artifact.version}/\` |`
  })
  const enRows = artifacts.map((artifact) => {
    return `| \`${artifact.version}\` | \`${artifact.version}\` | \`${artifact.version}/\` |`
  })
  const indexRows = artifacts.map((artifact) => `| \`${artifact.version}\` | [${artifact.version}/README.md](../../${artifact.version}/README.md) |`)
  const installRows = artifacts.flatMap((artifact) => [
    '### DSH `' + artifact.version + '`',
    '',
    '```sh',
    'dsh plugin --profile web add github:shaowenchen/dsh-web-legacy#' + artifact.version,
    '```',
    '',
  ])

  let changed = 0
  if (replaceRows(join(packageRoot, 'README.md'), enRows)) changed++
  if (replaceRows(join(packageRoot, 'README.zh-CN.md'), zhRows)) changed++
  if (replaceRows(join(packageRoot, 'README.md'), installRows, INSTALL_START, INSTALL_END)) changed++
  if (replaceRows(join(packageRoot, 'README.zh-CN.md'), installRows, INSTALL_START, INSTALL_END)) changed++
  if (replaceRows(join(packageRoot, 'docs', 'versions', 'README.md'), indexRows)) changed++
  for (const artifact of artifacts) {
    if (ensureVersionDoc(packageRoot, artifact)) changed++
  }
  log('release metadata synced: version ' + releaseVersion + ', ' + artifacts.length + ' artifact(s), ' + changed + ' file(s) updated')
  return { version: releaseVersion, artifacts, updatedFiles: changed }
}
