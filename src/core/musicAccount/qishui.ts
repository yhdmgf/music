import { httpFetch } from '@/utils/request'
import { toNewMusicInfo } from '@/utils'
import { formatPlayTime } from '@/utils/common'
import {
  cookieMapToHeader,
  hasQishuiLoginSession,
  normalizeQishuiCookie,
  parseQishuiCookiePairs,
  readQishuiSession,
} from './qishuiSession'

type Row = Record<string, any>

const QISHUI_API = 'https://api.qishui.com'
const QISHUI_SCAN_LOGIN_URL = 'https://bff-pc.qishui.com/light/invoke/scan_login'
const QISHUI_UA = 'LunaPC/3.5.2(412998333)'
const BROWSER_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
const PASSPORT_VERSION = '2.4.13'
const DEFAULT_DEVICE_ID = '3753066532709850'
const DEFAULT_IID = '3753066532713946'
const SESSION_KEYS = ['sessionid', 'sessionid_ss', 'sid_tt', 'sid_guard'] as const

const qrJars = new Map<string, Record<string, string>>()

const pcQuery = (extra: Record<string, string> = {}): string => {
  return new URLSearchParams({
    aid: '386088',
    app_name: 'luna_pc',
    region: 'cn',
    geo_region: 'cn',
    os_region: 'cn',
    sim_region: '',
    device_id: DEFAULT_DEVICE_ID,
    cdid: '',
    iid: DEFAULT_IID,
    version_name: '3.5.2',
    version_code: '30050200',
    channel: 'official',
    build_mode: 'master',
    network_carrier: '',
    ac: 'wifi',
    tz_name: 'Asia/Shanghai',
    resolution: '',
    device_platform: 'windows',
    device_type: 'Windows',
    os_version: 'Windows 10',
    fp: DEFAULT_DEVICE_ID,
    ...extra,
  }).toString()
}

const passportQuery = (): string => {
  return new URLSearchParams({
    passport_jssdk_version: PASSPORT_VERSION,
    passport_jssdk_type: 'normal',
    is_from_ttaccountsdk: '1',
    aid: '386088',
    next: QISHUI_API,
  }).toString()
}

const parseSetCookieHeaders = (headers: Row | undefined): Record<string, string> => {
  const raw = headers?.['set-cookie'] ?? headers?.['Set-Cookie']
  const text = Array.isArray(raw) ? raw.join(', ') : typeof raw == 'string' ? raw : ''
  const result: Record<string, string> = {}
  if (!text) return result
  // Set-Cookie 可能被合并为一行，按逗号切分时避开 Expires=Wed, 22 Dec 这样的日期。
  for (const segment of text.split(/,(?=\s*[!#$%&'*+\-.^_`|~0-9A-Za-z]+=)/)) {
    const first = segment.split(';')[0]?.trim()
    if (!first) continue
    const eq = first.indexOf('=')
    if (eq <= 0) continue
    const name = first.slice(0, eq).trim()
    const value = first.slice(eq + 1).trim()
    if (name && value) result[name] = value
  }
  return result
}

const mergeCookies = (base: Record<string, string>, extra: Record<string, string>): Record<string, string> => {
  const merged = { ...base }
  for (const [name, value] of Object.entries(extra)) {
    if (value) merged[name] = value
    else delete merged[name]
  }
  return merged
}

const extractSessionFields = (body: Row): Record<string, string> => {
  const result: Record<string, string> = {}
  const data = (body?.data ?? {}) as Row
  for (const key of SESSION_KEYS) {
    const value = data[key] ?? body?.[key]
    if (typeof value == 'string' && value.trim()) result[key] = value.trim()
  }
  return result
}

const getHeaderCookie = (cookie: string): string => normalizeQishuiCookie(cookie)

const requestRaw = async(
  url: string,
  options: {
    method?: 'GET' | 'POST'
    headers?: Record<string, string>
    body?: string
    signal?: AbortSignal
    timeout?: number
  } = {},
): Promise<{ body: Row, headers: Row, statusCode: number }> => {
  const { method = 'GET', headers = {}, body, signal, timeout = 15000 } = options
  if (signal?.aborted) throw new Error('cancelled')
  const request = httpFetch(url, {
    method,
    headers: {
      Accept: 'application/json, text/plain, */*',
      'Cache-Control': 'no-cache, no-store',
      ...headers,
    },
    body,
    cache: 'default',
    timeout,
  })
  const cancel = () => { request.cancelHttp() }
  signal?.addEventListener('abort', cancel, { once: true })
  try {
    const response = await request.promise
    if (signal?.aborted) throw new Error('cancelled')
    if (response.statusCode == 401 || response.statusCode == 403) throw new Error('login_required')
    if (response.statusCode == 429) throw new Error('restricted')
    if (!response.ok) throw new Error('network')
    let parsed: Row
    if (typeof response.body == 'string') {
      try { parsed = JSON.parse(response.body) } catch { throw new Error('unavailable') }
    } else if (response.body && typeof response.body == 'object') {
      parsed = response.body as Row
    } else throw new Error('unavailable')
    return { body: parsed, headers: (response.headers ?? {}) as Row, statusCode: response.statusCode ?? 200 }
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    if (['cancelled', 'restricted', 'login_required', 'network', 'unavailable'].includes(message)) throw error
    throw new Error('network')
  } finally {
    signal?.removeEventListener('abort', cancel)
  }
}

const assertApiOk = (body: Row) => {
  if (body.status_code != null && body.status_code !== 0) {
    const message = String(body.status_info?.status_msg ?? body.message ?? '')
    if (body.status_code == 1000016 || /登录|失效|过期|未登录|unauth|session/i.test(message)) throw new Error('login_required')
    throw new Error('unavailable')
  }
}

const businessHeaders = (cookie: string): Record<string, string> => ({
  'User-Agent': QISHUI_UA,
  Referer: 'https://www.qishui.com/',
  Origin: 'https://www.qishui.com',
  Cookie: getHeaderCookie(cookie),
})

const passportHeaders = (cookie?: string): Record<string, string> => ({
  'User-Agent': BROWSER_UA,
  Referer: 'https://www.qishui.com/',
  Origin: 'https://www.qishui.com',
  'Accept-Language': 'zh-CN,zh;q=0.9',
  ...(cookie ? { Cookie: getHeaderCookie(cookie) } : {}),
})

export interface QishuiQr {
  token: string
  scanUrl: string
  expiresAt: number
}

// 官方下发的 qrcode_index_url 指向已下线的网页，App 认的是同 token 的 PC 扫码唤起地址。
export const buildQishuiScanUrl = (indexUrl: string, fallbackToken?: string): string => {
  let token = ''
  try {
    token = new URL(String(indexUrl || '')).searchParams.get('token') || ''
  } catch {}
  if (!token) token = String(fallbackToken || '').trim()
  if (!token) throw new Error('unavailable')
  const target = new URL(QISHUI_SCAN_LOGIN_URL)
  target.searchParams.set('token', token)
  target.searchParams.set('os', 'Windows')
  target.searchParams.set('computer_name', 'Windows-PC')
  return target.toString().replace(/\+/g, '%20')
}

export const createQishuiQrLogin = async(signal?: AbortSignal): Promise<QishuiQr> => {
  const url = `${QISHUI_API}/passport/web/get_qrcode/?${passportQuery()}&need_logo=false&need_short_url=false&is_new_login=1`
  const response = await requestRaw(url, { headers: passportHeaders(), signal })
  const body = response.body
  if (body.status_code != null && body.status_code !== 0) throw new Error('unavailable')
  const data = (body.data ?? body) as Row
  const token = String(data.token ?? '')
  if (!token) throw new Error('unavailable')
  const scanUrl = buildQishuiScanUrl(String(data.qrcode_index_url ?? ''), token)
  qrJars.set(token, parseSetCookieHeaders(response.headers))
  const expire = Number(data.expire_time ?? 0)
  const expiresAt = Number.isFinite(expire) && expire > 0
    ? (expire < 1e12 ? expire * 1000 : expire)
    : Date.now() + 120_000
  return { token, scanUrl, expiresAt }
}

export interface QishuiQrPollResult {
  status: 'waiting' | 'scanned' | 'expired' | 'confirmed' | 'failed'
  cookie?: string
  message?: string
}

export const pollQishuiQrLogin = async(token: string, signal?: AbortSignal): Promise<QishuiQrPollResult> => {
  const pending = qrJars.get(token) ?? {}
  const body = new URLSearchParams({
    need_logo: 'false',
    need_short_url: 'false',
    is_frontier: 'true',
    token,
    is_new_login: '1',
    next: QISHUI_API,
  }).toString()
  const url = `${QISHUI_API}/passport/web/check_qrconnect/?${passportQuery()}`
  const response = await requestRaw(url, {
    method: 'POST',
    headers: {
      ...passportHeaders(cookieMapToHeader(pending)),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
    signal,
  })
  const data = (response.body.data ?? {}) as Row
  const nextJar = mergeCookies(pending, parseSetCookieHeaders(response.headers))
  Object.assign(nextJar, extractSessionFields(response.body))
  const sessionCookie = typeof data.session_cookie == 'string' ? data.session_cookie : response.body.session_cookie
  if (typeof sessionCookie == 'string' && sessionCookie) Object.assign(nextJar, parseQishuiCookiePairs(sessionCookie))
  qrJars.set(token, nextJar)

  if (hasQishuiLoginSession(cookieMapToHeader(nextJar))) {
    qrJars.delete(token)
    return { status: 'confirmed', cookie: cookieMapToHeader(nextJar) }
  }

  const rawStatus = String(data.status ?? '').toLowerCase()
  const errorCode = Number(data.error_code ?? response.body.error_code ?? 0)
  const accountFlow = String(data.account_flow ?? '').toLowerCase()
  const desc = String(data.description ?? response.body.description ?? response.body.message ?? '')
  if (errorCode == 7 || /太频繁|稍后再试|rate|frequent/i.test(desc)) {
    return { status: 'waiting', message: '请求稍频繁，稍后自动重试' }
  }
  if (accountFlow === 'verify' || errorCode === 2046) {
    return { status: 'scanned', message: '手机已确认，但账号还需要额外安全验证，建议改用 Cookie 登录' }
  }
  if (rawStatus.includes('scan')) return { status: 'scanned', message: '已扫码，请在汽水音乐 App 中确认登录' }
  if (rawStatus.includes('confirm') || rawStatus === '3' || rawStatus === 'success') return { status: 'scanned', message: '手机已确认，正在等待登录凭证…' }
  if (rawStatus.includes('expir') || rawStatus.includes('timeout') || errorCode === 5) {
    qrJars.delete(token)
    return { status: 'expired', message: '二维码已过期，请刷新' }
  }
  if (rawStatus === 'error' || rawStatus === 'failed') {
    return { status: 'failed', message: desc || '登录失败，请刷新二维码重试' }
  }
  return { status: 'waiting', message: '请使用汽水音乐 App 扫码并确认登录' }
}

export interface QishuiProfile {
  id: string
  nickname: string
  avatar: string
  isVip: boolean
  vipLabel: string
}

const mapVipLabel = (isVip: boolean, stageRaw: unknown): string => {
  const stage = String(stageRaw ?? '').trim().toLowerCase()
  if (stage.includes('svip') || stage.includes('super')) return 'SVIP'
  if (stage.includes('vip')) return 'VIP'
  return isVip ? 'VIP' : ''
}

const coverFromUrlCover = (urlCover: unknown): string => {
  if (!urlCover || typeof urlCover != 'object') return ''
  const cover = urlCover as Row
  const first = Array.isArray(cover.urls) && typeof cover.urls[0] == 'string' ? cover.urls[0] : ''
  const uri = typeof cover.uri == 'string' ? cover.uri : ''
  if (/^https?:\/\//i.test(first) && (!uri || first.includes(uri) || first.includes('?'))) return first
  if (!first && !uri) return ''
  let coverUrl = first.includes(uri) ? first : `${first}${uri}`
  if (coverUrl && !coverUrl.includes('~') && !coverUrl.includes('?')) {
    coverUrl += `~${cover.template_prefix || 'tplv-b829550vbb'}-crop-center:500:500.jpg`
  }
  return coverUrl
}

export const fetchQishuiProfileWithCookie = async(cookie: string, signal?: AbortSignal): Promise<QishuiProfile> => {
  const normalized = normalizeQishuiCookie(cookie)
  if (!hasQishuiLoginSession(normalized)) throw new Error('login_required')
  const response = await requestRaw(`${QISHUI_API}/luna/pc/me?${pcQuery()}`, {
    headers: businessHeaders(normalized),
    signal,
  })
  assertApiOk(response.body)
  const data = response.body
  const me = (data.my_info ?? data.user ?? data) as Row
  const id = String(me.id ?? me.user_id ?? '').trim()
  if (!id) throw new Error('login_required')
  const isVipFlag = Boolean(me.vip_info?.is_vip ?? me.is_vip)
  const stage = me.vip_stage ?? me.vip_info?.vip_stage ?? me.vip_info?.stage ?? ''
  const vipLabel = mapVipLabel(isVipFlag, stage)
  return {
    id,
    nickname: String(me.nickname ?? me.public_name ?? '').trim() || '汽水音乐账号',
    avatar: coverFromUrlCover(me.larger_avatar_url ?? me.medium_avatar_url ?? me.avatar_url ?? me.avatar),
    isVip: Boolean(vipLabel),
    vipLabel,
  }
}

export const verifyQishuiCookie = async(cookie: string, signal?: AbortSignal): Promise<QishuiProfile> => {
  return fetchQishuiProfileWithCookie(cookie, signal)
}

const requireStoredCookie = async(): Promise<string> => {
  const session = await readQishuiSession()
  if (!session) throw new Error('login_required')
  return session.cookie
}

export const fetchQishuiUserPlaylists = async(cookie: string, signal?: AbortSignal) => {
  const normalized = normalizeQishuiCookie(cookie)
  const response = await requestRaw(`${QISHUI_API}/luna/pc/me/playlist?${pcQuery({ count: '50' })}`, {
    headers: businessHeaders(normalized),
    signal,
  })
  assertApiOk(response.body)
  const items = (response.body.playlists ?? response.body.playlist_list ?? []) as Row[]
  if (!Array.isArray(items)) return []
  return items.map(item => ({
    id: String(item.id ?? ''),
    name: String(item.title ?? item.public_title ?? item.name ?? '').trim(),
    cover: coverFromUrlCover(item.url_cover ?? item.cover),
    count: Number(item.count_tracks ?? item.resource_cnt?.track_cnt ?? item.track_count ?? 0) || 0,
    kind: 'created' as const,
  })).filter(item => /^\d+$/.test(item.id) && item.name)
}

export const getQishuiUserPlaylists = async(signal?: AbortSignal) => {
  return fetchQishuiUserPlaylists(await requireStoredCookie(), signal)
}

const mapQishuiTrack = (entity: Row): null | Record<string, any> => {
  const track = (entity?.track ??
    entity?.track_wrapper?.track ??
    entity?.entity?.track ??
    entity?.entity?.track_wrapper?.track ??
    entity) as Row
  if (!track?.id && !track?.track_id) return null
  const id = String(track.id ?? track.track_id)
  const artists = Array.isArray(track.artists) ? track.artists.filter((artist: Row) => artist?.name) : []
  const rawDuration = Number(track.duration ?? track.duration_ms ?? 0)
  const durationMs = rawDuration > 10_000 ? rawDuration : rawDuration * 1000
  const album = (track.album ?? {}) as Row
  const types = ['128k', '320k', 'flac'].map(type => ({ type, size: null }))
  const _types = {
    '128k': { size: null },
    '320k': { size: null },
    flac: { size: null },
    flac24bit: { size: null },
  }
  return {
    singer: artists.map((artist: Row) => String(artist.name)).join('、'),
    name: String(track.name ?? track.title ?? id),
    albumName: String(album.name ?? ''),
    albumId: String(album.id ?? ''),
    source: 'qs',
    interval: formatPlayTime(Math.round(durationMs / 1000)),
    songmid: id,
    img: coverFromUrlCover(album.url_cover ?? track.url_cover),
    lrc: null,
    otherSource: null,
    types,
    _types,
    typeUrl: {},
  }
}

export const getQishuiPlaylistTracks = async(
  cookie: string,
  id: string,
  signal?: AbortSignal,
  progress?: (current: number, total: number) => void,
): Promise<LX.Music.MusicInfoOnline[]> => {
  if (!/^\d+$/.test(id)) throw new Error('login_required')
  const normalized = normalizeQishuiCookie(cookie)
  const tracks: LX.Music.MusicInfoOnline[] = []
  let cursor = '0'
  let expected: number | undefined
  for (let guard = 0; guard < 1000; guard++) {
    if (signal?.aborted) throw new Error('cancelled')
    const response = await requestRaw(`${QISHUI_API}/luna/pc/playlist/detail?${pcQuery({ playlist_id: id, cursor, count: '100' })}`, {
      headers: businessHeaders(normalized),
      signal,
    })
    assertApiOk(response.body)
    const data = response.body
    const playlist = (data.playlist ?? {}) as Row
    if (playlist.count_tracks != null) {
      const count = Number(playlist.count_tracks)
      if (Number.isFinite(count) && count >= 0) expected = count
    }
    const resources = Array.isArray(data.media_resources) ? data.media_resources as Row[] : []
    if (!resources.length) break
    for (const item of resources) {
      const formatted = mapQishuiTrack(item)
      if (formatted) tracks.push(toNewMusicInfo(formatted) as LX.Music.MusicInfoOnline)
    }
    progress?.(tracks.length, expected ?? tracks.length)
    if (expected != null && tracks.length >= expected) break
    const next = data.next_cursor ?? data.cursor
    if (next == null || String(next) === '' || String(next) === cursor) break
    cursor = String(next)
  }
  return tracks
}

export const getStoredQishuiCookie = requireStoredCookie
