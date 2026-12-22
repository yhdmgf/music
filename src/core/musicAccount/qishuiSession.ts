import { NativeModules } from 'react-native'

const { MusicCredentialModule } = NativeModules

export interface QishuiSession {
  cookie: string
}

const SESSION_KEYS = ['sessionid', 'sessionid_ss', 'sid_tt', 'sid_guard'] as const

export const normalizeQishuiCookie = (raw: string): string => {
  return String(raw ?? '')
    .trim()
    .replace(/^cookie\s*:\s*/i, '')
    .replace(/[\r\n]+/g, ';')
    .split(';')
    .map(part => part.trim())
    .filter(Boolean)
    .join('; ')
}

export const parseQishuiCookiePairs = (raw: string): Record<string, string> => {
  const pairs: Record<string, string> = {}
  for (const part of normalizeQishuiCookie(raw).split(';')) {
    const eq = part.indexOf('=')
    if (eq <= 0) continue
    const name = part.slice(0, eq).trim()
    const value = part.slice(eq + 1).trim()
    if (name && value) pairs[name] = value
  }
  return pairs
}

export const cookieMapToHeader = (pairs: Record<string, string>): string => {
  return Object.entries(pairs).map(([name, value]) => `${name}=${value}`).join('; ')
}

export const hasQishuiLoginSession = (cookie: string): boolean => {
  const pairs = parseQishuiCookiePairs(cookie)
  return SESSION_KEYS.some(key => Boolean(pairs[key]))
}

export const readQishuiSession = async(): Promise<QishuiSession | null> => {
  try {
    const raw: string | null | undefined = await MusicCredentialModule?.getQishuiSession?.()
    if (!raw) return null
    const parsed = JSON.parse(raw) as { cookie?: unknown }
    const cookie = normalizeQishuiCookie(typeof parsed.cookie == 'string' ? parsed.cookie : '')
    return hasQishuiLoginSession(cookie) ? { cookie } : null
  } catch {
    return null
  }
}

export const saveQishuiSession = async(cookie: string): Promise<QishuiSession> => {
  const normalized = normalizeQishuiCookie(cookie)
  if (!hasQishuiLoginSession(normalized)) throw new Error('login_required')
  const setSession = MusicCredentialModule?.setQishuiSession as ((value: string) => Promise<void>) | undefined
  if (!setSession) throw new Error('credential_storage')
  await setSession(JSON.stringify({ cookie: normalized }))
  return { cookie: normalized }
}

export const clearQishuiSession = async(): Promise<void> => {
  const clearSession = MusicCredentialModule?.clearQishuiSession as (() => Promise<void>) | undefined
  if (!clearSession) return
  await clearSession()
}
