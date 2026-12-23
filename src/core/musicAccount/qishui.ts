import { NativeModules } from 'react-native'
import { httpFetch } from '@/utils/request'
import { stringMd5 } from 'react-native-quick-md5'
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

interface QrSessionState {
  cookies: Record<string, string>
  isFrontier: boolean
  msToken: string
  verifyPortrait: string
  retryAfter?: number
}

const qrJars = new Map<string, QrSessionState>()
const QISHUI_OFFICIAL_HOST_RE = /(^|\.)(qishui\.com|douyin\.com)$/i

const randomBase64Url = (length: number): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
  let out = ''
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

const randomBizTraceId = (): string => {
  const hex = '0123456789abcdef'
  let out = ''
  for (let i = 0; i < 16; i++) out += hex[Math.floor(Math.random() * 16)]
  return out
}

const createMsToken = (): string => `${randomBase64Url(118)}==`

const createVerifyPortrait = (): string => {
  const hex = '0123456789abcdef'
  const part = (length: number) => {
    let out = ''
    for (let i = 0; i < length; i++) out += hex[Math.floor(Math.random() * 16)]
    return out
  }
  return `${part(8)}-${part(4)}-${part(4)}-${part(4)}-${part(12)}.login`
}

const createQrSessionState = (): QrSessionState => ({
  cookies: {},
  isFrontier: false,
  msToken: createMsToken(),
  verifyPortrait: createVerifyPortrait(),
})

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

const passportQuery = (session: QrSessionState, extra: Record<string, string> = {}): { query: string, traceId: string } => {
  const traceId = randomBizTraceId()
  const query = new URLSearchParams({
    passport_jssdk_version: PASSPORT_VERSION,
    passport_jssdk_type: 'normal',
    is_from_ttaccountsdk: '1',
    aid: '386088',
    language: 'zh',
    account_sdk_source: 'web',
    p_js_v: PASSPORT_VERSION,
    p_js_t: 'pro',
    p_zt: '3.3.5',
    p_ver: '1.0.29',
    request_host: 'app://resources',
    p_bd: '1.0.0.41',
    is_new_login: '1',
    is_from_iesaccountsaas: '1',
    device_platform: 'PC',
    version_code: '3.5.2',
    account_sdk_source_info: '00',
    biz_trace_id: traceId,
    device_id: DEFAULT_DEVICE_ID,
    install_id: DEFAULT_IID,
    did: DEFAULT_DEVICE_ID,
    iid: DEFAULT_IID,
    msToken: session.msToken,
    ...extra,
  }).toString()
  return { query, traceId }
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
  const addCookieText = (value: unknown) => {
    if (typeof value != 'string' || !value.trim()) return
    Object.assign(result, parseQishuiCookiePairs(value))
  }
  for (const key of SESSION_KEYS) {
    const value = data[key] ?? body?.[key]
    if (typeof value == 'string' && value.trim()) result[key] = value.trim()
  }
  for (const key of ['session_cookie', 'cookie']) {
    addCookieText(data[key])
    addCookieText(body?.[key])
  }
  for (const key of ['sessionid', 'session_id']) {
    const value = data[key] ?? body?.[key]
    if (typeof value == 'string' && value.trim()) result.sessionid = value.trim()
  }
  const auth = (data.auth ?? body?.auth) as Row | undefined
  if (auth && typeof auth == 'object') {
    for (const key of ['sessionid', 'session_id']) {
      const value = auth[key]
      if (typeof value == 'string' && value.trim()) result.sessionid = value.trim()
    }
    addCookieText(auth.cookie)
    addCookieText(auth.session_cookie)
  }
  return result
}

const getHeaderCookie = (cookie: string): string => normalizeQishuiCookie(cookie)

const requestResponse = async(
  url: string,
  options: {
    method?: 'GET' | 'POST'
    headers?: Record<string, string>
    body?: string
    signal?: AbortSignal
    timeout?: number
    redirect?: 'follow' | 'manual'
    credentials?: 'omit' | 'include' | 'same-origin'
  } = {},
): Promise<{ body: unknown, headers: Row, statusCode: number, ok: boolean, url?: string }> => {
  const { method = 'GET', headers = {}, body, signal, timeout = 15000, redirect, credentials } = options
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
    ...(redirect ? { redirect } : {}),
    ...(credentials ? { credentials } : {}),
  })
  const cancel = () => { request.cancelHttp() }
  signal?.addEventListener('abort', cancel, { once: true })
  try {
    const response = await request.promise
    if (signal?.aborted) throw new Error('cancelled')
    return {
      body: response.body,
      headers: (response.headers ?? {}) as Row,
      statusCode: response.statusCode ?? 200,
      ok: response.ok !== false && !(response.statusCode >= 400),
      url: response.url,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    if (['cancelled', 'restricted', 'login_required', 'network', 'unavailable'].includes(message)) throw error
    throw new Error('network')
  } finally {
    signal?.removeEventListener('abort', cancel)
  }
}

const requestRaw = async(
  url: string,
  options: Parameters<typeof requestResponse>[1] = {},
): Promise<{ body: Row, headers: Row, statusCode: number }> => {
  const response = await requestResponse(url, options)
  if (response.statusCode == 401 || response.statusCode == 403) throw new Error('login_required')
  if (response.statusCode == 429) throw new Error('restricted')
  if (!response.ok) throw new Error('network')
  let parsed: Row
  if (typeof response.body == 'string') {
    try { parsed = JSON.parse(response.body) } catch { throw new Error('unavailable') }
  } else if (response.body && typeof response.body == 'object') {
    parsed = response.body as Row
  } else throw new Error('unavailable')
  return { body: parsed, headers: response.headers, statusCode: response.statusCode }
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

const passportHeaders = (cookie?: string, session?: QrSessionState, traceId?: string, body?: string): Record<string, string> => ({
  'User-Agent': BROWSER_UA,
  Referer: 'https://www.qishui.com/',
  Origin: 'https://www.qishui.com',
  'Accept-Language': 'zh-CN,zh;q=0.9',
  ...(session ? {
    'x-tt-passport-verify-portrait': session.verifyPortrait,
    'x-tt-passport-trace-id': traceId || randomBizTraceId(),
  } : {}),
  ...(body ? { 'x-ss-stub': stringMd5(body).toUpperCase() } : {}),
  ...(cookie ? { Cookie: getHeaderCookie(cookie) } : {}),
})

export interface QishuiQr {
  token: string
  scanUrl: string
  expiresAt: number
}

// 官方 App 只认服务端下发的 qrcode_index_url 原样地址；改写成 PC 唤起页后，
// 手机只会把状态上报到 scanned，点确认后服务端永远不会变成 confirmed。
export const buildQishuiScanUrl = (indexUrl: string, fallbackToken?: string): string => {
  const raw = String(indexUrl || '').trim()
  if (raw) {
    try {
      const parsed = new URL(raw)
      if (parsed.protocol == 'https:' && QISHUI_OFFICIAL_HOST_RE.test(parsed.hostname)) return raw
    } catch {}
  }
  let token = String(fallbackToken || '').trim()
  if (!token) {
    const match = /[?&]token=([^&#]*)/.exec(raw)
    if (match?.[1]) {
      try { token = decodeURIComponent(match[1].replace(/\+/g, ' ')) } catch { token = match[1] }
    }
  }
  if (!token) throw new Error('unavailable')
  return `${QISHUI_SCAN_LOGIN_URL}?token=${encodeURIComponent(token)}&os=Windows&computer_name=Windows-PC`
}

export const createQishuiQrLogin = async(signal?: AbortSignal): Promise<QishuiQr> => {
  const session = createQrSessionState()
  const { query, traceId } = passportQuery(session, { next: QISHUI_API })
  const url = `${QISHUI_API}/passport/web/get_qrcode/?${query}&need_logo=false&need_short_url=false&is_new_login=1`
  const response = await requestRaw(url, { headers: passportHeaders(undefined, session, traceId), signal })
  const body = response.body
  if (body.status_code != null && body.status_code !== 0) throw new Error('unavailable')
  const data = (body.data ?? body) as Row
  const token = String(data.token ?? '')
  if (!token) throw new Error('unavailable')
  const scanUrl = buildQishuiScanUrl(String(data.qrcode_index_url ?? ''), token)
  session.cookies = parseSetCookieHeaders(response.headers)
  session.isFrontier = data.is_frontier === true || String(data.is_frontier).toLowerCase() == 'true'
  qrJars.set(token, session)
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

const fetchQishuiRedirectCookies = async(
  redirectUrl: string,
  session: QrSessionState,
  signal?: AbortSignal,
): Promise<Record<string, string>> => {
  let nextUrl = redirectUrl
  let cookies = { ...session.cookies }
  const nativeFetch = NativeModules?.MusicCredentialModule?.fetchQishuiRedirect as
    ((url: string, cookie: string) => Promise<string>) | undefined
  if (typeof nativeFetch == 'function') {
    try {
      const raw = await nativeFetch(redirectUrl, cookieMapToHeader(cookies))
      const parsed = JSON.parse(raw) as Row
      if (parsed?.cookies && typeof parsed.cookies == 'object') {
        return mergeCookies(cookies, parsed.cookies as Record<string, string>)
      }
    } catch {}
  }
  for (let hop = 0; hop < 5 && nextUrl; hop++) {
    let parsed: URL
    try {
      parsed = new URL(nextUrl, QISHUI_API)
    } catch {
      break
    }
    if (parsed.protocol != 'https:' || !QISHUI_OFFICIAL_HOST_RE.test(parsed.hostname)) break
    let response
    try {
      response = await requestResponse(parsed.toString(), {
        method: 'GET',
        headers: {
          ...passportHeaders(cookieMapToHeader(cookies), session),
          Accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
        },
        redirect: 'manual',
        credentials: 'omit',
        timeout: 10000,
        signal,
      })
    } catch {
      break
    }
    cookies = mergeCookies(cookies, parseSetCookieHeaders(response.headers))
    const location = response.headers?.location ?? response.headers?.Location
    const rawLocation = Array.isArray(location) ? location[0] : typeof location == 'string' ? location : ''
    if (response.statusCode >= 300 && response.statusCode < 400 && rawLocation) {
      try {
        nextUrl = new URL(rawLocation, parsed.toString()).toString()
      } catch {
        break
      }
    } else {
      break
    }
  }
  return cookies
}

export const pollQishuiQrLogin = async(token: string, signal?: AbortSignal): Promise<QishuiQrPollResult> => {
  let session = qrJars.get(token)
  if (!session) {
    session = createQrSessionState()
    qrJars.set(token, session)
  }
  if (session.retryAfter && Date.now() < session.retryAfter) {
    return { status: 'waiting', message: '请求稍频繁，稍后自动重试' }
  }
  const pending = session.cookies
  const body = new URLSearchParams({
    need_logo: 'false',
    need_short_url: 'false',
    is_frontier: session.isFrontier ? 'true' : 'false',
    token,
    is_new_login: '1',
    next: QISHUI_API,
  }).toString()
  const { query, traceId } = passportQuery(session)
  const url = `${QISHUI_API}/passport/web/check_qrconnect/?${query}`
  const response = await requestRaw(url, {
    method: 'POST',
    headers: {
      ...passportHeaders(cookieMapToHeader(pending), session, traceId, body),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
    signal,
  })
  const data = (response.body.data ?? {}) as Row
  let nextJar = mergeCookies(pending, parseSetCookieHeaders(response.headers))
  Object.assign(nextJar, extractSessionFields(response.body))
  session.cookies = nextJar

  const rawStatus = String(data.status ?? response.body.status ?? '').trim().toLowerCase()
  const errorCode = Number(data.error_code ?? response.body.error_code ?? 0)
  const accountFlow = String(data.account_flow ?? '').toLowerCase()
  const desc = String(data.description ?? response.body.description ?? response.body.message ?? '')
  const redirectUrl = typeof data.redirect_url == 'string' && data.redirect_url.trim()
    ? data.redirect_url.trim()
    : typeof response.body.redirect_url == 'string' && response.body.redirect_url.trim()
      ? response.body.redirect_url.trim()
      : ''
  const confirmed = rawStatus === '3' || rawStatus === '4' || rawStatus === 'confirmed' || rawStatus === 'success'
    || data.logged_in === true || response.body.logged_in === true
    || typeof data.session_cookie == 'string' || typeof response.body.session_cookie == 'string'
    || Boolean(data.auth && typeof data.auth == 'object')
    || Boolean(redirectUrl)

  if (errorCode == 7 && !confirmed) {
    session.retryAfter = Date.now() + 5000
    return { status: 'waiting', message: '请求稍频繁，稍后自动重试' }
  }
  if (accountFlow === 'verify' || errorCode === 2046) {
    return { status: 'scanned', message: '手机已确认，但账号还需要额外安全验证，建议改用 Cookie 登录' }
  }
  if (errorCode === 2 || errorCode === 5 || rawStatus === 'expired' || rawStatus === 'expire' || rawStatus === 'timeout') {
    qrJars.delete(token)
    return { status: 'expired', message: '二维码已过期，请刷新' }
  }
  if (confirmed) {
    if (!hasQishuiLoginSession(cookieMapToHeader(nextJar)) && redirectUrl) {
      const harvested = await fetchQishuiRedirectCookies(redirectUrl, session, signal)
      nextJar = mergeCookies(nextJar, harvested)
      session.cookies = nextJar
    }
    const cookie = cookieMapToHeader(nextJar)
    if (hasQishuiLoginSession(cookie)) {
      qrJars.delete(token)
      return { status: 'confirmed', cookie }
    }
    return { status: 'scanned', message: '手机已确认，正在获取登录凭证…' }
  }
  if (rawStatus.includes('scan') || rawStatus === '2') return { status: 'scanned', message: '已扫码，请在汽水音乐 App 中确认登录' }
  if (rawStatus === 'error' || rawStatus === 'failed') {
    return { status: 'failed', message: desc || '登录失败，请刷新二维码重试' }
  }
  if (errorCode != 0 && !/太频繁|稍后再试|rate|frequent|访问太频繁|操作频繁/i.test(desc)) {
    return { status: 'failed', message: desc || `汽水扫码失败（${errorCode}）` }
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
