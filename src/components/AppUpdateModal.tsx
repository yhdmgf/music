import { useEffect, useRef, useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import Modal, { type ModalType } from '@/components/common/Modal'
import Text from '@/components/common/Text'
import Button from '@/components/common/Button'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { Q_UI } from '@/theme/ui'
import {
  getDownloadCandidates,
  subscribeUpdatePrompt,
  type UpdateInfo,
} from '@/utils/appUpdate'
import {
  cancelDownload,
  downloadApk,
  installApk,
  onAppUpdateProgress,
} from '@/utils/nativeModules/appUpdate'

type UpdateStatus = 'idle' | 'downloading' | 'done' | 'error'

const formatBytes = (value: number) => {
  if (!Number.isFinite(value) || value <= 0) return '0 MB'
  if (value >= 1024 * 1024) return `${(value / 1024 / 1024).toFixed(1)} MB`
  return `${(value / 1024).toFixed(0)} KB`
}

const getErrorMessage = (error: unknown, fallback: string) => {
  if (error && typeof error == 'object' && 'message' in error) {
    const message = String((error as { message?: unknown }).message ?? '')
    if (message) return message
  }
  return fallback
}

export default () => {
  const theme = useTheme()
  const modalRef = useRef<ModalType>(null)
  const [info, setInfo] = useState<UpdateInfo | null>(null)
  const [status, setStatus] = useState<UpdateStatus>('idle')
  const [progress, setProgress] = useState({ downloaded: 0, total: 0, percent: 0 })
  const [filePath, setFilePath] = useState('')
  const [message, setMessage] = useState('')
  const downloadingRef = useRef(false)

  useEffect(() => {
    return subscribeUpdatePrompt(updateInfo => {
      downloadingRef.current = false
      setInfo(updateInfo)
      setStatus('idle')
      setProgress({ downloaded: 0, total: updateInfo.size, percent: 0 })
      setFilePath('')
      setMessage('')
      modalRef.current?.setVisible(true)
    })
  }, [])

  useEffect(() => {
    downloadingRef.current = status == 'downloading'
  }, [status])

  useEffect(() => {
    return onAppUpdateProgress(event => {
      if (!downloadingRef.current) return
      setProgress({
        downloaded: event.downloaded,
        total: event.total,
        percent: event.percent,
      })
    })
  }, [])

  const install = async(path: string) => {
    setFilePath(path)
    setStatus('done')
    setProgress(prev => {
      const total = prev.total || info?.size || prev.downloaded
      return { downloaded: total, total, percent: 1 }
    })
    setMessage('下载完成，正在调起安装…')
    try {
      await installApk(path)
      setMessage('已调起系统安装')
    } catch (error) {
      setMessage(getErrorMessage(error, '无法调起安装，请点击“安装”重试'))
    }
  }

  const handleDownload = async() => {
    if (!info || status == 'downloading') return
    setStatus('downloading')
    setMessage('')
    setProgress({ downloaded: 0, total: info.size, percent: 0 })
    let lastError: unknown = null
    for (const url of getDownloadCandidates(info)) {
      try {
        const path = await downloadApk(url, info.assetName, info.size)
        if (!downloadingRef.current) return
        await install(path)
        return
      } catch (error) {
        const text = getErrorMessage(error, '下载失败')
        if (/取消|cancel/i.test(text)) {
          setStatus('idle')
          setProgress({ downloaded: 0, total: info.size, percent: 0 })
          return
        }
        lastError = error
      }
    }
    setStatus('error')
    setMessage(getErrorMessage(lastError, '更新包下载失败，请检查网络后重试'))
  }

  const handleCancel = () => {
    downloadingRef.current = false
    setStatus('idle')
    setMessage('')
    setProgress({ downloaded: 0, total: info?.size ?? 0, percent: 0 })
    void cancelDownload()
  }

  const handleClose = () => {
    if (status == 'downloading') return
    modalRef.current?.setVisible(false)
  }

  const handleHide = () => {
    if (status != 'downloading') setInfo(null)
  }

  const total = progress.total || info?.size || 0
  const downloaded = Math.min(progress.downloaded, total > 0 ? total : progress.downloaded)
  const remaining = Math.max(0, total - downloaded)
  const percent = total > 0 ? Math.min(1, downloaded / total) : progress.percent
  const percentText = `${Math.round(percent * 100)}%`
  const fillWidth = `${Math.max(0, Math.min(100, percent * 100))}%` as `${number}%`

  return (
    <Modal
      ref={modalRef}
      bgColor="rgba(0,0,0,0.48)"
      bgHide={false}
      keyHide={status != 'downloading'}
      onHide={handleHide}
    >
      {info
        ? <View style={styles.container}>
            <View style={{ ...styles.card, backgroundColor: theme['c-content-background'] }}>
              <Text style={styles.title} color={theme['c-font']}>发现新版本 v{info.version}</Text>
              <Text style={styles.subtitle} color={theme['c-font-label']}>
                当前版本 v{info.currentVersion} · 最新版本 v{info.version}
              </Text>

              <Text style={styles.sectionTitle} color={theme['c-font']}>更新公告</Text>
              <ScrollView style={styles.notesScroll} showsVerticalScrollIndicator={false}>
                <Text style={styles.notes} color={theme['c-font']}>{info.notes}</Text>
              </ScrollView>

              <View style={{ ...styles.sizeRow, borderTopColor: theme['c-border-background'] }}>
                <Text style={styles.sizeText} color={theme['c-font-label']}>
                  安装包 {info.assetName}{info.size > 0 ? ` · ${formatBytes(info.size)}` : ''}
                </Text>
              </View>

              {status == 'downloading'
                ? <View style={styles.downloadArea}>
                    <View style={{ ...styles.progressTrack, backgroundColor: theme['c-button-background'] }}>
                      <View style={{ ...styles.progressFill, width: fillWidth, backgroundColor: theme['c-primary-font'] }} />
                    </View>
                    <Text style={styles.progressText} color={theme['c-font']}>
                      已下载 {formatBytes(downloaded)} · 未下载 {formatBytes(remaining)} · {percentText}
                    </Text>
                  </View>
                : status == 'done'
                  ? <View style={styles.downloadArea}>
                      <View style={{ ...styles.progressTrack, backgroundColor: theme['c-button-background'] }}>
                        <View style={{ ...styles.progressFill, width: '100%', backgroundColor: theme['c-primary-font'] }} />
                      </View>
                      <Text style={styles.progressText} color={theme['c-font']}>
                        已下载 {formatBytes(total || downloaded)} · 未下载 0 MB · 100%
                      </Text>
                      {message ? <Text style={styles.message} color={theme['c-font-label']}>{message}</Text> : null}
                    </View>
                  : null}

              {status == 'error' && message
                ? <Text style={styles.error} color={theme['c-primary-font']}>{message}</Text>
                : null}

              <View style={styles.actions}>
                {status == 'downloading'
                  ? <Button style={{ ...styles.btn, backgroundColor: theme['c-button-background'] }} onPress={handleCancel}>
                      <Text style={styles.btnText} color={theme['c-font']}>取消下载</Text>
                    </Button>
                  : status == 'done'
                    ? <>
                        <Button style={{ ...styles.btn, backgroundColor: theme['c-button-background'] }} onPress={handleClose}>
                          <Text style={styles.btnText} color={theme['c-font']}>稍后</Text>
                        </Button>
                        <Button style={{ ...styles.btn, backgroundColor: theme['c-primary-font'] }} onPress={() => { void install(filePath) }}>
                          <Text style={styles.btnText} color={theme['c-content-background']}>安装</Text>
                        </Button>
                      </>
                    : <>
                        <Button style={{ ...styles.btn, backgroundColor: theme['c-button-background'] }} onPress={handleClose}>
                          <Text style={styles.btnText} color={theme['c-font']}>稍后</Text>
                        </Button>
                        <Button style={{ ...styles.btn, backgroundColor: theme['c-primary-font'] }} onPress={() => { void handleDownload() }}>
                          <Text style={styles.btnText} color={theme['c-content-background']}>
                            {status == 'error' ? '重试' : '立即更新'}
                          </Text>
                        </Button>
                      </>}
              </View>
            </View>
          </View>
        : null}
    </Modal>
  )
}

const styles = createStyle({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '82%',
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 15,
    fontWeight: '600',
  },
  notesScroll: {
    maxHeight: 240,
  },
  notes: {
    fontSize: 14,
    lineHeight: 21,
  },
  sizeRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  sizeText: {
    fontSize: 12,
  },
  downloadArea: {
    marginTop: 14,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    marginTop: 8,
    fontSize: 13,
  },
  message: {
    marginTop: 6,
    fontSize: 12,
  },
  error: {
    marginTop: 10,
    fontSize: 13,
    lineHeight: 19,
  },
  actions: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btn: {
    minWidth: 86,
    marginLeft: 10,
    borderRadius: Q_UI.radius.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 15,
    fontWeight: '600',
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
})