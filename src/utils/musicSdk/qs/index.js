import { formatPlayTime } from '../../index'
import { httpFetch } from '../../request'

const SEARCH_URL = 'https://api.qishui.com/luna/pc/search/all'
const SEO_TRACK_URL = 'https://api.qishui.com/luna/h5/seo_track'
const QISHUI_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  Referer: 'https://www.qishui.com/',
}

const buildCoverUrl = (album) => {
  const cover = album?.url_cover
  if (!cover?.uri) return ''
  const host = Array.isArray(cover.urls) && cover.urls[0] ? cover.urls[0] : 'https://p3-luna.douyinpic.com/img/'
  const prefix = cover.template_prefix || 'tplv-b829550vbb'
  return `${host}${cover.uri}~${prefix}-crop-center:500:500.jpg`
}

const formatTrack = (track) => {
  const durationSeconds = Math.round(Number(track.duration || 0) / 1000)
  const types = ['128k', '320k', 'flac'].map(type => ({ type, size: null }))
  const _types = { '128k': { size: null }, '320k': { size: null }, flac: { size: null } }
  return {
    singer: (track.artists ?? []).map(artist => artist?.name).filter(Boolean).join('、'),
    name: track.name || '',
    albumName: track.album?.name || '',
    albumId: track.album?.id || '',
    source: 'qs',
    interval: formatPlayTime(durationSeconds),
    songmid: String(track.id),
    img: buildCoverUrl(track.album),
    lrc: null,
    types,
    _types,
    typeUrl: {},
  }
}

const musicSearch = {
  limit: 30,
  async search(str, page = 1, limit) {
    limit ??= this.limit
    const url = `${SEARCH_URL}?q=${encodeURIComponent(str)}&aid=386088&device_platform=web&channel=pc_web`
    const { promise } = httpFetch(url, { headers: QISHUI_HEADERS, timeout: 8000 })
    const { body } = await promise
    const groups = body?.result_groups
    if (!Array.isArray(groups)) throw new Error('汽水音乐搜索结果异常')
    const tracks = []
    for (const group of groups) {
      for (const item of group?.data ?? []) {
        const track = item?.entity?.track
        if (item?.meta?.item_type === 'track' && track?.id && typeof track.name === 'string') tracks.push(track)
      }
    }
    const list = tracks.map(formatTrack)
    return { list, total: list.length, allPage: page, limit, source: 'qs' }
  },
}

const fetchSeoTrack = async(songmid) => {
  const url = `${SEO_TRACK_URL}?track_id=${encodeURIComponent(String(songmid))}`
  const { promise } = httpFetch(url, { headers: QISHUI_HEADERS, timeout: 12000 })
  const { body } = await promise
  if (!body?.track_player) throw new Error('汽水音乐歌曲信息获取失败')
  return body
}

const formatTime = (ms) => {
  const time = Math.max(0, Number(ms) || 0)
  const minutes = String(Math.floor(time / 60000)).padStart(2, '0')
  const seconds = String(Math.floor((time % 60000) / 1000)).padStart(2, '0')
  const millis = String(time % 1000).padStart(3, '0')
  return `${minutes}:${seconds}.${millis}`
}

const parseQishuiLyric = (content) => {
  const lrcLines = []
  const lxLines = []
  for (const rawLine of String(content || '').replace(/\r/g, '').split('\n')) {
    const match = /^\[(\d+),\d+\](.*)$/.exec(rawLine)
    if (!match) continue
    const start = Number(match[1])
    const time = formatTime(start)
    const text = match[2].replace(/<-?\d+,-?\d+,-?\d+>/g, '')
    lrcLines.push(`[${time}]${text}`)
    lxLines.push(`[${time}]${match[2].replace(/<(-?\d+),(-?\d+),-?\d+>/g, '<$1,$2>')}`)
  }
  return {
    lyric: lrcLines.join('\n'),
    lxlyric: lxLines.join('\n'),
    tlyric: '',
  }
}

const getLyric = (songInfo) => {
  const promise = fetchSeoTrack(songInfo.songmid ?? songInfo.id).then(body => {
    const lyric = parseQishuiLyric(body.lyric?.content)
    if (!lyric.lyric) throw new Error('汽水音乐暂无歌词')
    return lyric
  })
  return { promise, canceleFn() {} }
}

const getPic = (songInfo) => {
  return Promise.resolve(songInfo.img || '')
}

const QUALITY_BITRATE = {
  '128k': 128000,
  '192k': 128000,
  '320k': 320000,
  flac: Infinity,
  flac24bit: Infinity,
}

const pickVideo = (videoList, quality) => {
  const videos = (videoList || []).filter(video => video?.main_url)
  if (!videos.length) return null
  const target = QUALITY_BITRATE[quality] ?? 320000
  videos.sort((a, b) => (a.video_meta?.bitrate || 0) - (b.video_meta?.bitrate || 0))
  return videos.find(video => (video.video_meta?.bitrate || 0) >= target) || videos[videos.length - 1]
}

const getMusicUrl = (songInfo, quality = '320k') => {
  const promise = fetchSeoTrack(songInfo.songmid ?? songInfo.id).then(async body => {
    let picked = null
    try {
      const videoModel = typeof body.track_player?.video_model === 'string'
        ? JSON.parse(body.track_player.video_model)
        : body.track_player?.video_model
      picked = pickVideo(videoModel?.video_list, quality)
    } catch {}
    if (!picked?.main_url) {
      const backupUrl = `https://api.qs.vip/music/?act=url&id=${encodeURIComponent(String(songInfo.songmid ?? songInfo.id))}&quality=${encodeURIComponent(quality)}`
      const { promise: backupPromise } = httpFetch(backupUrl, { timeout: 5000 })
      const { body: backupBody } = await backupPromise
      if (backupBody?.code === 200 && backupBody?.data?.url) {
        return { url: backupBody.data.url, type: quality }
      }
      throw new Error('汽水音乐播放链接获取失败')
    }
    const bitrate = picked.video_meta?.bitrate || 0
    const type = bitrate >= 280000 ? '320k' : '128k'
    return { url: picked.main_url, type }
  })
  return { promise, canceleFn() {} }
}

export default {
  musicSearch,
  getMusicUrl,
  getLyric,
  getPic,
}
