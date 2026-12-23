import { DeviceEventEmitter, NativeModules } from 'react-native'

const { AppUpdateModule } = NativeModules

export interface AppUpdateProgressEvent {
  fileName: string
  downloaded: number
  total: number
  percent: number
  done: boolean
  error?: string
}

export const downloadApk = (url: string, fileName: string, expectedSize = 0): Promise<string> => {
  if (!AppUpdateModule?.downloadApk) return Promise.reject(new Error('当前版本不支持应用内下载'))
  return AppUpdateModule.downloadApk(url, fileName, expectedSize)
}

export const cancelDownload = async(): Promise<void> => {
  if (!AppUpdateModule?.cancelDownload) return
  await AppUpdateModule.cancelDownload()
}

export const installApk = async(filePath: string): Promise<void> => {
  if (!AppUpdateModule?.installApk) throw new Error('当前版本不支持应用内安装')
  await AppUpdateModule.installApk(filePath)
}

export const onAppUpdateProgress = (handler: (event: AppUpdateProgressEvent) => void) => {
  const subscription = DeviceEventEmitter.addListener('appUpdateProgress', handler)
  return () => { subscription.remove() }
}