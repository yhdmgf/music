// import './app_setting'

declare namespace LX {
  type OnlineSource = 'bi' | 'kw' | 'kg' | 'tx' | 'wy' | 'mg' | 'qs'
  type Source = OnlineSource | 'local'
  type Quality = '128k' | '320k' | 'flac' | 'flac24bit' | '192k' | 'ape' | 'wav'
  type QualityList = Partial<Record<LX.Source, LX.Quality[]>>

  type ShareType = 'system' | 'clipboard'

}
