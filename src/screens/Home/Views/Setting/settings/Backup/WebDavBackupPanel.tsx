import { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import Text from '@/components/common/Text'
import PressButton from '@/components/common/Button'
import { useTheme } from '@/store/theme/hook'
import { createStyle, confirmDialog } from '@/utils/tools'
import InputItem from '../../components/InputItem'
import Button from '../../components/Button'
import SubTitle from '../../components/SubTitle'
import {
  buildBackupZip,
  defaultWebDavConfig,
  displaySnapshotName,
  downloadWebDavSnapshot,
  formatSize,
  getWebDavConfig,
  listWebDavSnapshots,
  parseBackupZip,
  restoreParsedBackup,
  saveWebDavConfig,
  snapshotKindLabel,
  testWebDavConnection,
  uploadWebDavSnapshot,
  type WebDavConfig,
  type WebDavSnapshot,
} from './webdavBackup'

type TemplateKey = 'jianguoyun' | 'alist' | 'nextcloud'

const templates: Array<{ key: TemplateKey, label: string, endpoint: string, hint: string }> = [
  {
    key: 'jianguoyun',
    label: '坚果云',
    endpoint: 'https://dav.jianguoyun.com/dav/',
    hint: '请在坚果云网页端「账户信息 → 安全选项 → 第三方应用管理」添加应用并生成专用密码。',
  },
  {
    key: 'alist',
    label: 'Alist / OpenList',
    endpoint: 'https://your-domain.com/dav/',
    hint: '填写 Alist / OpenList 的 WebDAV 地址和账号密码，远端目录填写 WebDAV 中的路径。',
  },
  {
    key: 'nextcloud',
    label: 'Nextcloud',
    endpoint: 'https://cloud.example.com/remote.php/dav/files/username/',
    hint: '地址通常以 /remote.php/dav/files/用户名/ 结尾，密码建议使用应用专用密码。',
  },
]

const retentionOptions = [
  { value: 5, label: '5 份' },
  { value: 10, label: '10 份' },
  { value: 20, label: '20 份' },
  { value: 0, label: '不限制' },
]

const errorText = (error: unknown) => error instanceof Error ? error.message : String(error || '操作失败，请重试')

export default () => {
  const theme = useTheme()
  const [config, setConfig] = useState<WebDavConfig>(defaultWebDavConfig)
  const [template, setTemplate] = useState<TemplateKey>('jianguoyun')
  const [saved, setSaved] = useState(false)
  const [snapshots, setSnapshots] = useState<WebDavSnapshot[]>([])
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [statusKind, setStatusKind] = useState<'info' | 'error'>('info')
  const busyRef = useRef(false)

  useEffect(() => {
    let cancelled = false
    void getWebDavConfig().then(async(value) => {
      if (cancelled) return
      setConfig(value)
      setTemplate(value.endpoint.includes('jianguoyun.com') ? 'jianguoyun' : value.endpoint.includes('remote.php') ? 'nextcloud' : 'alist')
      const ready = Boolean(value.username.trim() && value.password)
      setSaved(ready)
      if (!ready) return
      try {
        const list = await listWebDavSnapshots(value)
        if (!cancelled) setSnapshots(list)
      } catch (error) {
        if (!cancelled) {
          setStatusKind('error')
          setStatus(errorText(error))
        }
      }
    }).catch(() => {})
    return () => { cancelled = true }
  }, [])

  const activeTemplate = templates.find(item => item.key === template) ?? templates[0]
  const canUse = Boolean(config.username.trim() && config.password) && !busy

  const update = (key: keyof WebDavConfig) => (value: string, callback: (value: string) => void) => {
    setConfig(current => ({ ...current, [key]: value }))
    callback(value)
  }

  const applyTemplate = (item: (typeof templates)[number]) => {
    setTemplate(item.key)
    setConfig(current => ({
      ...current,
      endpoint: item.endpoint,
      directory: item.key === 'jianguoyun' && (!current.directory.trim() || current.directory === 'NewToolBoxBackup')
        ? 'NewToolBoxBackup'
        : current.directory,
    }))
  }

  const run = async(task: () => Promise<void>, initial = '') => {
    if (busyRef.current) return
    busyRef.current = true
    setBusy(true)
    if (initial) setStatus(initial)
    setStatusKind('info')
    try {
      await task()
    } catch (error) {
      setStatusKind('error')
      setStatus(errorText(error))
    } finally {
      busyRef.current = false
      setBusy(false)
    }
  }

  const save = () => {
    void run(async() => {
      const normalized = await saveWebDavConfig(config)
      setConfig(normalized)
      setSaved(true)
      const list = await listWebDavSnapshots(normalized)
      setSnapshots(list)
      setStatus(`配置已保存，远端目录现有 ${list.length} 份备份`)
    }, '正在保存并连接云端…')
  }

  const test = () => {
    void run(async() => {
      const message = await testWebDavConnection(config)
      setStatus(message)
    }, '正在测试连接…')
  }

  const refresh = () => {
    void run(async() => {
      const list = await listWebDavSnapshots(config)
      setSnapshots(list)
      setStatus(`已刷新，共 ${list.length} 份备份`)
    }, '正在读取云端备份列表…')
  }

  const backupNow = () => {
    void run(async() => {
      setStatus('正在打包歌单与设置并上传…')
      const { fileName, base64, summary } = await buildBackupZip()
      const result = await uploadWebDavSnapshot(config, fileName, base64)
      const list = await listWebDavSnapshots(config)
      setSnapshots(list)
      setStatus(`备份成功：${displaySnapshotName(fileName)}（歌单 ${summary.playlists} 个 / ${summary.songs} 首，收藏 ${summary.favorites} 首，历史 ${summary.history} 条${result.removed ? `，已清理 ${result.removed} 份旧备份` : ''}）`)
    }, '准备备份…')
  }

  const performRestore = async(snapshot: WebDavSnapshot) => {
    setStatus(`正在下载并解析「${displaySnapshotName(snapshot.name)}」…`)
    const base64 = await downloadWebDavSnapshot(config, snapshot.name)
    const parsed = await parseBackupZip(base64)
    const counts = parsed.counts
    const sourceLabel = snapshotKindLabel(snapshot.name)
    const ok = await confirmDialog({
      message: `从「${displaySnapshotName(snapshot.name)}」(${sourceLabel}) 恢复：\n歌单 ${counts.playlists} 个（${counts.songs} 首）\n收藏 ${counts.favorites} 首 · 播放历史 ${counts.history} 条${parsed.kind === 'qmusic' ? '\n同时恢复设置与主题' : ''}\n\n恢复会合并到现有歌单，不会删除已有数据。`,
      confirmButtonText: '立即恢复',
      cancelButtonText: '取消',
      bgClose: false,
    })
    if (!ok) {
      setStatus('已取消恢复')
      return
    }
    await restoreParsedBackup(parsed)
    setStatus(`恢复完成：歌单 ${counts.playlists} 个（${counts.songs} 首）、收藏 ${counts.favorites} 首、播放历史 ${counts.history} 条`)
  }

  const restoreSnapshot = (snapshot: WebDavSnapshot) => {
    void run(async() => {
      await performRestore(snapshot)
    }, '准备恢复备份…')
  }

  const quickRestore = () => {
    void run(async() => {
      let list = snapshots
      if (!list.length) {
        list = await listWebDavSnapshots(config)
        setSnapshots(list)
      }
      if (!list.length) throw new Error('远端目录里还没有备份，请先点击「立即备份」')
      await performRestore(list[0])
    }, '正在查找最近一份备份…')
  }

  return (
    <View style={styles.wrapper}>
      <SubTitle title="WebDAV 云备份">
        <Text size={12} color={theme['q-text-secondary']}>支持坚果云等 WebDAV：多份备份按时间命名，可恢复任意一份，支持快速恢复最近备份，并兼容导入 NewToolBox 备份。</Text>
      </SubTitle>
      <View style={styles.templateRow}>
        {templates.map(item => (
          <PressButton
            key={item.key}
            accessibilityRole="radio"
            accessibilityState={{ selected: template === item.key }}
            disabled={busy}
            onPress={() => { applyTemplate(item) }}
            style={[
              styles.templateChip,
              {
                backgroundColor: template === item.key ? theme['q-surface-tint'] : theme['q-surface-base'],
                borderColor: template === item.key ? theme['q-accent-text'] : theme['q-outline'],
              },
            ]}
          >
            <Text size={13} color={template === item.key ? theme['q-accent-text'] : theme['q-text-primary']}>{item.label}</Text>
          </PressButton>
        ))}
      </View>
      <Text style={styles.hint} size={12} color={theme['q-text-secondary']}>{activeTemplate.hint}</Text>

      <InputItem immediate editable={!busy} label="服务器地址" value={config.endpoint}
        onChanged={update('endpoint')} placeholder="https://dav.jianguoyun.com/dav/" inputMode="url" />
      <InputItem immediate editable={!busy} label="用户名 / 邮箱" value={config.username}
        onChanged={update('username')} placeholder="坚果云为登录邮箱" autoCapitalize="none" />
      <InputItem immediate editable={!busy} label="应用密码" value={config.password}
        onChanged={update('password')} placeholder="坚果云请填写应用专用密码" secureTextEntry autoCapitalize="none" />
      <InputItem immediate editable={!busy} label="远端备份目录" value={config.directory}
        onChanged={update('directory')} placeholder="NewToolBoxBackup" autoCapitalize="none" />

      <View style={styles.retentionBlock}>
        <Text style={styles.retentionTitle} size={13} color={theme['q-text-primary']}>云端最多保留快照份数</Text>
        <View style={styles.templateRow}>
          {retentionOptions.map(option => (
            <PressButton
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected: config.maxSnapshots === option.value }}
              disabled={busy}
              onPress={() => { setConfig(current => ({ ...current, maxSnapshots: option.value })) }}
              style={[
                styles.templateChip,
                {
                  backgroundColor: config.maxSnapshots === option.value ? theme['q-surface-tint'] : theme['q-surface-base'],
                  borderColor: config.maxSnapshots === option.value ? theme['q-accent-text'] : theme['q-outline'],
                },
              ]}
            >
              <Text size={13} color={config.maxSnapshots === option.value ? theme['q-accent-text'] : theme['q-text-primary']}>{option.label}</Text>
            </PressButton>
          ))}
        </View>
        <Text style={styles.retentionDesc} size={12} color={theme['q-text-secondary']}>超出上限后，新备份上传成功会自动清理最早的旧备份，节省云盘空间。</Text>
      </View>

      <View style={styles.actions}>
        <Button disabled={busy} onPress={test}>测试连接</Button>
        <Button disabled={busy} onPress={save}>保存配置</Button>
      </View>
      <View style={styles.actions}>
        <Button disabled={!canUse} onPress={backupNow}>立即备份</Button>
        <Button disabled={!canUse} onPress={quickRestore}>快速恢复最近备份</Button>
        <Button disabled={!canUse} onPress={refresh}>刷新备份列表</Button>
      </View>
      {!canUse && !busy ? <Text style={styles.hint} size={12} color={theme['q-text-secondary']}>请先填写用户名与应用密码，保存后即可备份和恢复。</Text> : null}
      {status || busy ? (
        <View style={[styles.statusCard, { backgroundColor: theme['q-surface-tint'], borderColor: statusKind === 'error' ? '#d45757' : theme['q-outline'] }]}>
          {busy ? <ActivityIndicator size="small" color={theme['q-accent']} /> : null}
          <Text accessibilityLiveRegion="polite" style={styles.statusText} size={12} color={theme['q-text-primary']}>{status || '正在处理…'}</Text>
        </View>
      ) : null}

      <View style={styles.snapSection}>
        <Text style={styles.snapTitle} size={13} color={theme['q-text-primary']}>云端备份（{snapshots.length}）</Text>
        {snapshots.map(snapshot => (
          <View key={snapshot.name} style={[styles.snapCard, { backgroundColor: theme['q-surface-base'], borderColor: theme['q-outline'] }]}>
            <View style={styles.snapInfo}>
              <Text size={14} color={theme['q-text-primary']}>{displaySnapshotName(snapshot.name)}</Text>
              <Text size={12} color={theme['q-text-secondary']}>{snapshotKindLabel(snapshot.name)} · {formatSize(snapshot.size)}</Text>
              <Text size={11} color={theme['q-text-secondary']} numberOfLines={1}>{snapshot.name}</Text>
            </View>
            <Button disabled={busy} onPress={() => { restoreSnapshot(snapshot) }}>恢复</Button>
          </View>
        ))}
        {!snapshots.length ? (
          <Text style={styles.empty} size={12} color={theme['q-text-secondary']}>{saved ? '还没有读取到备份，可点击「刷新备份列表」重新获取。' : '保存 WebDAV 配置后可查看云端备份。'}</Text>
        ) : null}
      </View>
    </View>
  )
}

const styles = createStyle({
  wrapper: {
    marginBottom: 8,
  },
  templateRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  templateChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hint: {
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 12,
    lineHeight: 18,
  },
  retentionBlock: {
    marginBottom: 14,
  },
  retentionTitle: {
    paddingHorizontal: 16,
    fontWeight: '600',
  },
  retentionDesc: {
    paddingHorizontal: 16,
    marginTop: 8,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  statusText: {
    flex: 1,
    lineHeight: 19,
  },
  snapSection: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  snapTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  snapCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  snapInfo: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  empty: {
    paddingVertical: 14,
    textAlign: 'center',
    lineHeight: 18,
  },
})