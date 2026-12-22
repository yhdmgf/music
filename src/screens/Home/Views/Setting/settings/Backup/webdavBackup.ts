import { NativeModules } from 'react-native'
import JSZip from 'jszip'

import { LIST_IDS } from '@/config/constant'
import defaultSetting from '@/config/defaultSetting'
import { addListMusics, createList, getListMusics } from '@/core/list'
import { playHistory } from '@/core/playHistory'
import listState from '@/store/list/state'
import settingState from '@/store/setting/state'
import { portableSettings } from '@/utils/cloudSnapshot'
import { backupCounts, parseLocalBackup, settingsForParts, type LocalBackup } from '@/utils/localBackup'
import { filterMusicList } from '@/utils'
import type { HistoryEntry } from '@/utils/playHistory'
import { getAllLists } from './actions'
import { restoreLocalBackup } from './localSettingsFile'

export interface WebDavConfig {
  endpoint: string
  username: string
  password: string
  directory: string
  maxSnapshots: number
}

export const defaultWebDavConfig: WebDavConfig = {
  endpoint: 'https://dav.jianguoyun.com/dav/',
  username: '',
  password: '',
  directory: 'NewToolBoxBackup',
  maxSnapshots: 20,
}

export interface WebDavSnapshot {
  name: string
  size: number
  lastModified: number
}

export interface BackupSummary {
  playlists: number
  songs: number
  favorites: number
  history: number
}

export interface ParsedBackup {
  kind: 'qmusic' | 'newtoolbox'
  createdAt: number
  lists: Array<LX.List.MyListInfo & { list: LX.Music.MusicInfo[] }>
  favorites: LX.Music.MusicInfo[]
  history: Array<HistoryEntry<LX.Music.MusicInfo>>
  qmusicData?: LocalBackup
  counts: BackupSummary
}

interface NativeWebDavBackup {
  getConfig: () => Promise<string>
  saveConfig: (raw: string) => Promise<string>
  testConnection: (raw: string) => Promise<string>
  listSnapshots: (raw: string) => Promise<string>
  uploadSnapshot: (raw: string, fileName: string, base64: string) => Promise<string>
  downloadSnapshot: (raw: string, fileName: string) => Promise<string>
  deleteSnapshot: (raw: string, fileName: string) => Promise<void>
}

const native = () => {
  const module = NativeModules.WebDavBackupModule as NativeWebDavBackup | undefined
  if (!module) throw new Error('当前安装包不支持 WebDAV 备份，请更新到最新版本')
  return module
}

export const getWebDavConfig = async(): Promise<WebDavConfig> => {
  const raw = await native().getConfig()
  const value = JSON.parse(raw) as Partial<WebDavConfig>
  return { ...defaultWebDavConfig, ...value }
}

export const saveWebDavConfig = async(config: WebDavConfig): Promise<WebDavConfig> => {
  const raw = await native().saveConfig(JSON.stringify(config))
  return JSON.parse(raw) as WebDavConfig
}

export const testWebDavConnection = async(config: WebDavConfig): Promise<string> => {
  const raw = await native().testConnection(JSON.stringify(config))
  const result = JSON.parse(raw) as { message?: string }
  return result.message ?? '连接成功'
}

export const listWebDavSnapshots = async(config: WebDavConfig): Promise<WebDavSnapshot[]> => {
  const raw = await native().listSnapshots(JSON.stringify(config))
  return JSON.parse(raw) as WebDavSnapshot[]
}

export const uploadWebDavSnapshot = async(config: WebDavConfig, fileName: string, base64: string) => {
  const raw = await native().uploadSnapshot(JSON.stringify(config), fileName, base64)
  return JSON.parse(raw) as { uploaded: string; removed: number }
}

export const downloadWebDavSnapshot = async(config: WebDavConfig, fileName: string): Promise<string> => {
  return native().downloadSnapshot(JSON.stringify(config), fileName)
}

export const deleteWebDavSnapshot = async(config: WebDavConfig, fileName: string): Promise<void> => {
  return native().deleteSnapshot(JSON.stringify(config), fileName)
}

/* ------------------------------ 时间与展示 ------------------------------ */

const pad = (value: number, length = 2) => String(value).padStart(length, '0')

export const snapshotFileName = (date = new Date()) => {
  return `qmusic_backup_${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}_${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}.zip`
}

export const displaySnapshotName = (name: string) => {
  const matched = /(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})/.exec(name)
  if (!matched) return name.replace(/\.zip$/i, '')
  return `${matched[1]}-${matched[2]}-${matched[3]} ${matched[4]}:${matched[5]}:${matched[6]}`
}

export const snapshotKindLabel = (name: string) => name.startsWith('ntb_backup_') ? 'NewToolBox 备份' : 'Q-music 备份'

export const formatSize = (bytes: number) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return '未知大小'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

/* ------------------------------ 歌曲格式互转 ------------------------------ */

const ntbTypeBySource: Record<string, string> = {
  wy: '网易云',
  kg: '酷狗',
  tx: 'QQ',
  kw: '酷我',
  mg: '咪咕',
  qs: '汽水',
  local: '本地',
}
const sourceByNtbType: Record<string, LX.OnlineSource | 'local'> = {
  网易云: 'wy',
  酷狗: 'kg',
  QQ: 'tx',
  酷我: 'kw',
  咪咕: 'mg',
  汽水: 'qs',
  本地: 'local',
}

const parseIntervalMs = (interval?: string | null) => {
  if (!interval) return 0
  const parts = interval.split(':').map(part => Number(part))
  if (parts.some(part => !Number.isFinite(part))) return 0
  return parts.reduce((total, part) => total * 60 + part, 0) * 1000
}
const formatInterval = (durationMs: number) => {
  if (!Number.isFinite(durationMs) || durationMs <= 0) return null
  const total = Math.round(durationMs / 1000)
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

const toNtbSong = (song: LX.Music.MusicInfo): Record<string, unknown> => {
  const meta = song.meta as unknown as Record<string, unknown>
  const type = ntbTypeBySource[song.source] ?? '网易云'
  const rawId = song.source == 'kg'
    ? String(meta.hash ?? meta.songId ?? song.id)
    : String(meta.songId ?? song.id)
  const id = rawId.replace(/^(wy|tx|kw|kg|mg|bi|qs)_/, '')
  const localPath = song.source == 'local' ? String(meta.filePath ?? '') : ''
  return {
    album: String(meta.albumName ?? ''),
    albumId: meta.albumId != null ? String(meta.albumId) : '',
    artist: song.singer ?? '',
    artistId: '',
    durationMs: parseIntervalMs(song.interval),
    formatLabel: '',
    id,
    isMv: '0',
    isOriginal: true,
    localPath,
    localUri: '',
    mvId: '',
    pic: String(meta.picUrl ?? ''),
    title: song.name ?? '',
    type,
    uniqueKey: `${type}_${id}`,
    webAlbumPicShort: '',
    webArtistPicShort: '',
  }
}

const fromNtbSong = (input: unknown): LX.Music.MusicInfo | null => {
  if (!input || typeof input != 'object') return null
  const raw = input as Record<string, unknown>
  const source = sourceByNtbType[String(raw.type ?? '')]
  if (!source) return null
  const idValue = String(raw.id ?? '').trim()
  const name = String(raw.title ?? '').trim()
  if (!idValue || !name) return null
  const singer = String(raw.artist ?? '').trim()
  const albumName = String(raw.album ?? '').trim()
  const albumId = raw.albumId != null ? String(raw.albumId) : ''
  const picUrl = typeof raw.pic == 'string' ? raw.pic : ''
  const interval = formatInterval(Number(raw.durationMs ?? 0))
  if (source == 'local') {
    const filePath = String(raw.localPath ?? '').trim()
    if (!filePath) return null
    const ext = /\.(\w+)$/.exec(filePath)?.[1] ?? ''
    return {
      id: filePath,
      name,
      singer,
      source: 'local',
      interval,
      meta: { songId: filePath, albumName, picUrl, filePath, ext },
    }
  }
  if (source == 'kg') {
    const hash = idValue
    return {
      id: `${idValue}_${hash}`,
      name,
      singer,
      source: 'kg',
      interval,
      meta: {
        songId: idValue,
        albumName,
        albumId,
        picUrl,
        hash,
        qualitys: [{ type: '128k', size: null, hash }],
        _qualitys: { '128k': { size: null, hash } },
      },
    }
  }
  const baseMeta = {
    songId: idValue,
    albumName,
    albumId,
    picUrl,
    qualitys: [{ type: '128k' as LX.Quality, size: null }],
    _qualitys: { '128k': { size: null } },
  }
  if (source == 'tx') {
    return {
      id: `tx_${idValue}`,
      name,
      singer,
      source: 'tx',
      interval,
      meta: { ...baseMeta, strMediaMid: idValue, albumMid: albumId },
    }
  }
  if (source == 'mg') {
    return {
      id: `mg_${idValue}`,
      name,
      singer,
      source: 'mg',
      interval,
      meta: { ...baseMeta, copyrightId: idValue },
    }
  }
  return {
    id: `${source}_${idValue}`,
    name,
    singer,
    source: source as 'wy' | 'kw' | 'qs',
    interval,
    meta: baseMeta,
  }
}

const mapSongs = (input: unknown): LX.Music.MusicInfo[] => {
  if (!Array.isArray(input)) return []
  const result: LX.Music.MusicInfo[] = []
  const seen = new Set<string>()
  for (const item of input) {
    const song = fromNtbSong(item)
    if (!song) continue
    const key = `${song.source}:${song.id}`
    if (seen.has(key)) continue
    seen.add(key)
    result.push(song)
  }
  return filterMusicList(result)
}

/* ------------------------------ 备份打包 ------------------------------ */

const prefString = (value: unknown) => ({ t: 'S', v: JSON.stringify(value) })

export const buildBackupZip = async(): Promise<{ fileName: string; base64: string; summary: BackupSummary }> => {
  const createdAt = Date.now()
  const data: LocalBackup = { format: 'qmusic-local', version: 1, createdAt }
  const settings = settingsForParts(portableSettings({ ...settingState.setting }, { ...defaultSetting }), ['settings', 'theme'])
  if (Object.keys(settings).length) data.settings = settings
  data.lists = await getAllLists()
  await playHistory.load()
  data.history = playHistory.snapshot().entries
  const counts = backupCounts(data)
  const lists = data.lists ?? []
  const loveList = lists.find(list => list.id === LIST_IDS.LOVE)
  const userLists = lists.filter(list => list.id !== LIST_IDS.DEFAULT && list.id !== LIST_IDS.LOVE && list.id !== LIST_IDS.TEMP)
  const ntbPlaylists = userLists.map(list => ({
    coverUrl: '',
    createTime: createdAt,
    id: list.id.replace(/^userlist_ntb_/, '').replace(/^userlist_/, ''),
    name: list.name,
    songs: list.list.map(toNtbSong),
  }))
  const totalSongs = userLists.reduce((total, list) => total + list.list.length, 0)
  const favorites = (loveList?.list ?? []).map(toNtbSong)
  const historySongs = (data.history ?? []).map(entry => toNtbSong(entry.track))
  const ntbLibrary = {
    newtoolbox_music_library_v1: {
      favorite_tracks: prefString(favorites),
      local_playlists: prefString(ntbPlaylists),
      play_history: prefString(historySongs),
    },
    newtoolbox_music_queue_v1: {
      current_index: { t: 'I', v: 0 },
      play_mode: { t: 'S', v: 'LIST' },
      queue_tracks: prefString([]),
    },
  }
  const manifest = {
    schemaVersion: 1,
    appId: 'io.github.nshpiter.qmusic.mobile',
    appName: 'Q-music',
    appVersionName: String(process.versions.app ?? ''),
    createdAtMs: createdAt,
    totalPrefCount: 5,
    totalEntryCount: totalSongs + favorites.length + historySongs.length,
    modules: [{ moduleId: 'music_library', prefCount: 5, entryCount: totalSongs + favorites.length + historySongs.length }],
  }
  const zip = new JSZip()
  zip.file('manifest.json', JSON.stringify(manifest))
  zip.file('prefs/music_library.json', JSON.stringify(ntbLibrary))
  zip.file('qmusic_backup.json', JSON.stringify(data))
  const bytes = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE', compressionOptions: { level: 6 } })
  const base64 = Buffer.from(bytes).toString('base64')
  return {
    fileName: snapshotFileName(new Date(createdAt)),
    base64,
    summary: {
      playlists: userLists.length,
      songs: totalSongs,
      favorites: favorites.length,
      history: historySongs.length,
    },
  }
}

/* ------------------------------ 备份解析 ------------------------------ */

const qmusicParsed = (data: LocalBackup): ParsedBackup => {
  const lists = (data.lists ?? []) as ParsedBackup['lists']
  const playlists = lists.filter(list => list.id !== LIST_IDS.DEFAULT && list.id !== LIST_IDS.LOVE && list.id !== LIST_IDS.TEMP)
  const love = lists.find(list => list.id === LIST_IDS.LOVE)
  return {
    kind: 'qmusic',
    createdAt: data.createdAt,
    lists,
    favorites: love?.list ?? [],
    history: data.history ?? [],
    qmusicData: data,
    counts: {
      playlists: playlists.length,
      songs: playlists.reduce((total, list) => total + list.list.length, 0),
      favorites: love?.list.length ?? 0,
      history: data.history?.length ?? 0,
    },
  }
}

const ntbPrefValue = (prefs: Record<string, unknown>, key: string): unknown => {
  const entry = prefs[key]
  if (!entry) return null
  if (typeof entry == 'object' && entry != null && 'v' in entry) {
    const value = (entry as { v: unknown }).v
    if (typeof value != 'string') return value
    try { return JSON.parse(value) } catch { return value }
  }
  if (typeof entry == 'string') {
    try { return JSON.parse(entry) } catch { return entry }
  }
  return null
}

const parseNtbLibrary = (text: string): ParsedBackup => {
  const root = JSON.parse(text) as Record<string, unknown>
  const modules = root.prefs && typeof root.prefs == 'object' ? root.prefs as Record<string, unknown> : root
  const library = (modules.newtoolbox_music_library_v1 ?? {}) as Record<string, unknown>
  const playlistsRaw = ntbPrefValue(library, 'local_playlists')
  const favoritesRaw = ntbPrefValue(library, 'favorite_tracks')
  const historyRaw = ntbPrefValue(library, 'play_history')
  const lists: ParsedBackup['lists'] = []
  if (Array.isArray(playlistsRaw)) {
    playlistsRaw.forEach((item, index) => {
      if (!item || typeof item != 'object') return
      const playlist = item as Record<string, unknown>
      const songs = mapSongs(playlist.songs)
      if (!songs.length) return
      const rawId = String(playlist.id ?? `pl_${index}`).replace(/[^A-Za-z0-9_-]/g, '')
      lists.push({
        id: `userlist_ntb_${rawId || index}`,
        name: String(playlist.name ?? `导入歌单 ${index + 1}`),
        list: songs,
        source: undefined,
        sourceListId: undefined,
        locationUpdateTime: null,
      } as unknown as ParsedBackup['lists'][number])
    })
  }
  const favorites = mapSongs(favoritesRaw)
  const createdAt = Date.now()
  const history: ParsedBackup['history'] = []
  const seen = new Set<string>()
  if (Array.isArray(historyRaw)) {
    historyRaw.forEach((item, index) => {
      const track = fromNtbSong(item)
      if (!track) return
      const key = `${track.source}:${track.id}`
      if (seen.has(key)) return
      seen.add(key)
      history.push({ track, playedAt: Math.max(0, createdAt - index * 1000), playCount: 1 })
    })
  }
  return {
    kind: 'newtoolbox',
    createdAt,
    lists,
    favorites,
    history,
    counts: {
      playlists: lists.length,
      songs: lists.reduce((total, list) => total + list.list.length, 0),
      favorites: favorites.length,
      history: history.length,
    },
  }
}

export const parseBackupZip = async(base64: string): Promise<ParsedBackup> => {
  let zip: JSZip
  try {
    zip = await JSZip.loadAsync(new Uint8Array(Buffer.from(base64, 'base64')))
  } catch {
    throw new Error('备份文件已损坏或不是有效的 ZIP 压缩包')
  }
  const qmusicFile = zip.file('qmusic_backup.json')
  if (qmusicFile) {
    const raw = await qmusicFile.async('string')
    return qmusicParsed(parseLocalBackup(raw, { ...defaultSetting }))
  }
  const prefsFile = zip.file('prefs/music_library.json')
  if (prefsFile) {
    const text = await prefsFile.async('string')
    return parseNtbLibrary(text)
  }
  throw new Error('无法识别的备份格式（既不是 Q-music 备份也不是 NewToolBox 备份）')
}

/* ------------------------------ 恢复 ------------------------------ */

export const restoreParsedBackup = async(parsed: ParsedBackup) => {
  if (parsed.kind === 'qmusic' && parsed.qmusicData) {
    await restoreLocalBackup(parsed.qmusicData, ['settings', 'theme', 'lists', 'history'])
    return
  }
  for (const list of parsed.lists) {
    const existing = listState.userList.find(item => item.id === list.id)
    if (existing) {
      const current = await getListMusics(list.id)
      const have = new Set(current.map(song => song.id))
      const missing = list.list.filter(song => !have.has(song.id))
      if (missing.length) await addListMusics(list.id, missing, 'bottom')
    } else {
      await createList({ id: list.id, name: list.name, list: list.list })
    }
  }
  if (parsed.favorites.length) {
    const current = await getListMusics(listState.loveList.id)
    const have = new Set(current.map(song => song.id))
    const missing = parsed.favorites.filter(song => !have.has(song.id))
    if (missing.length) await addListMusics(listState.loveList.id, missing, 'bottom')
  }
  if (parsed.history.length) await playHistory.merge(parsed.history)
}