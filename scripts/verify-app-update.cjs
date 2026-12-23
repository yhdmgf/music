const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')
const root = path.join(__dirname, '..')

function loadUpdate(version, fetchImpl) {
  const source = fs.readFileSync(path.join(root, 'src/utils/appUpdate.ts'), 'utf8')
  const context = {
    exports: {},
    Error,
    Array,
    Number,
    String,
    Promise,
    AbortController,
    setTimeout,
    clearTimeout,
    process: { versions: { app: version } },
    fetch: fetchImpl,
    require: id => {
      if (id != './updateSources') throw new Error(id)
      return {
        compareVersions: (a, b) => {
          const aa = a.split('.').map(Number)
          const bb = b.split('.').map(Number)
          for (let i = 0; i < 3; i++) if (aa[i] != bb[i]) return aa[i] - bb[i]
          return 0
        },
        validVersion: value => typeof value == 'string' && /^\d+\.\d+\.\d+$/.test(value),
      }
    },
  }
  vm.runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, context)
  return context.exports
}

const release = (version, body = '') => ({
  tag_name: `v${version}`,
  name: `Q-music v${version}`,
  body,
  draft: false,
  prerelease: false,
  html_url: `https://github.com/yhdmgf/music/releases/tag/v${version}`,
  assets: [
    { name: `Q-music-v${version}-arm64-v8a.apk`, size: 12345678, browser_download_url: `https://github.com/yhdmgf/music/releases/download/v${version}/Q-music-v${version}-arm64-v8a.apk` },
  ],
})

test('启动检查优先读取带更新公告和 arm64 安装包的正式版', async() => {
  const urls = []
  const update = loadUpdate('1.0.4', async url => {
    urls.push(url)
    if (url.includes('gitee.com')) return { ok: false, status: 404, json: async() => ({}) }
    return { ok: true, status: 200, json: async() => [release('1.0.5', '本次更新：\n- 启动时自动检查更新\n- 支持应用内下载')] }
  })
  const info = await update.checkForAppUpdate()
  assert.ok(info)
  assert.equal(info.version, '1.0.5')
  assert.equal(info.currentVersion, '1.0.4')
  assert.match(info.notes, /启动时自动检查更新/)
  assert.match(info.assetName, /arm64-v8a\.apk$/)
  assert.ok(urls.some(url => url.includes('gitee.com/api/v5/repos/yhdmgf/music/releases')))
  assert.ok(urls.some(url => url.includes('api.github.com/repos/yhdmgf/music/releases')))
  const candidates = update.getDownloadCandidates(info)
  assert.equal(candidates[0], info.assetUrl)
  assert.ok(candidates.some(url => url.startsWith('https://ghfast.top/https://github.com/')))
})

test('当前已是最新版本时不弹出更新公告', async() => {
  const update = loadUpdate('1.0.5', async() => ({
    ok: true,
    status: 200,
    json: async() => [release('1.0.5', '旧公告')],
  }))
  assert.equal(await update.checkForAppUpdate(), null)
})

test('更新公告缺失时提供兜底文案，忽略草稿与预发布版本', async() => {
  const update = loadUpdate('1.0.4', async url => {
    if (url.includes('gitee.com')) return { ok: false, status: 404, json: async() => ({}) }
    return {
      ok: true,
      status: 200,
      json: async() => [
        { ...release('9.9.9', '预发布'), prerelease: true },
        { ...release('8.8.8', '草稿'), draft: true },
        release('1.0.6', ''),
      ],
    }
  })
  const info = await update.checkForAppUpdate()
  assert.equal(info.version, '1.0.6')
  assert.match(info.notes, /v1\.0\.6 已发布/)
})