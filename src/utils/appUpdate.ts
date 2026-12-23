import { compareVersions, validVersion } from './updateSources'

const OWNER = 'yhdmgf'
const REPO = 'music'
const RELEASE_ENDPOINTS = [
  { source: 'Gitee', url: `https://gitee.com/api/v5/repos/${OWNER}/${REPO}/releases?per_page=10` },
  { source: 'GitHub', url: `https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=10` },
]

interface RawAsset {
  name?: string
  size?: number
  browser_download_url?: string
  download_url?: string
  url?: string
}

interface RawRelease {
  tag_name?: string
  tag?: string
  name?: string
  body?: string
  description?: string
  draft?: boolean
  prerelease?: boolean
  html_url?: string
  assets?: RawAsset[]
}

export interface UpdateInfo {
  version: string
  currentVersion: string
  notes: string
  releaseName: string
  releaseUrl: string
  assetName: string
  assetUrl: string
  size: number
  source: string
}

export const currentAppVersion = (): string => String(process.versions?.app ?? '0.0.0').split('-')[0]

const fetchJson = async(url: string, timeout = 10000): Promise<unknown> => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Q-music-App',
      },
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return await response.json()
  } finally {
    clearTimeout(timer)
  }
}

const pickApkAsset = (assets: RawAsset[]): RawAsset | null => {
  const apks = assets.filter(asset => typeof asset.name == 'string' && asset.name.toLowerCase().endsWith('.apk'))
  return apks.find(asset => /arm64-v8a/i.test(asset.name ?? '')) ?? apks[0] ?? null
}

const parseRelease = (raw: RawRelease, source: string): UpdateInfo | null => {
  if (!raw || raw.draft) return null
  const version = String(raw.tag_name ?? raw.tag ?? '').replace(/^v/i, '')
  if (!validVersion(version)) return null
  const asset = pickApkAsset(Array.isArray(raw.assets) ? raw.assets : [])
  if (!asset?.name) return null
  const assetUrl = String(asset.browser_download_url ?? asset.download_url ?? asset.url ?? '')
  if (!/^https?:\/\//.test(assetUrl)) return null
  const notes = String(raw.body ?? raw.description ?? raw.name ?? '').trim()
  return {
    version,
    currentVersion: currentAppVersion(),
    notes: notes || `v${version} 已发布，建议更新到最新版本。`,
    releaseName: String(raw.name ?? `v${version}`),
    releaseUrl: String(raw.html_url ?? ''),
    assetName: asset.name,
    assetUrl,
    size: Number(asset.size ?? 0) || 0,
    source,
  }
}

export const checkForAppUpdate = async(): Promise<UpdateInfo | null> => {
  const current = currentAppVersion()
  const results = await Promise.allSettled(RELEASE_ENDPOINTS.map(async endpoint => {
    const data = await fetchJson(endpoint.url, endpoint.source == 'Gitee' ? 3500 : 9000)
    const releases = Array.isArray(data) ? data as RawRelease[] : []
    const parsed = releases
      .filter(release => !release.prerelease)
      .map(release => parseRelease(release, endpoint.source))
      .filter((info): info is UpdateInfo => info != null)
      .sort((a, b) => compareVersions(b.version, a.version))
    if (!parsed.length) throw new Error('没有找到可用安装包')
    return parsed[0]
  }))
  const available = results
    .flatMap(result => result.status == 'fulfilled' ? [result.value] : [])
    .sort((a, b) => compareVersions(b.version, a.version))
  if (!available.length) throw new Error('更新信息获取失败，请检查网络后重试')
  const latest = available[0]
  return compareVersions(latest.version, current) > 0 ? latest : null
}

export const getDownloadCandidates = (info: UpdateInfo): string[] => {
  const urls = [info.assetUrl]
  if (/^https:\/\/github\.com\//.test(info.assetUrl)) {
    urls.push(`https://ghfast.top/${info.assetUrl}`, `https://gh-proxy.com/${info.assetUrl}`)
  }
  return Array.from(new Set(urls))
}

type UpdatePromptListener = (info: UpdateInfo) => void
let promptListener: UpdatePromptListener | null = null

export const subscribeUpdatePrompt = (listener: UpdatePromptListener) => {
  promptListener = listener
  return () => {
    if (promptListener === listener) promptListener = null
  }
}

export const promptUpdate = (info: UpdateInfo) => {
  promptListener?.(info)
}

export const checkAndPromptUpdate = async(): Promise<UpdateInfo | null> => {
  const info = await checkForAppUpdate()
  if (info) promptUpdate(info)
  return info
}