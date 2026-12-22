import { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, AppState, Image, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native'
import Clipboard from '@react-native-clipboard/clipboard'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Text from '@/components/common/Text'
import { useTheme } from '@/store/theme/hook'
import { invalidateMusicAccountProfile, invalidateMusicAccountVerification, notifyMusicAccountChange } from '@/core/musicAccount'
import { createQishuiQrLogin, pollQishuiQrLogin, verifyQishuiCookie, type QishuiQr } from '@/core/musicAccount/qishui'
import { normalizeQishuiCookie, saveQishuiSession } from '@/core/musicAccount/qishuiSession'
import { generateQrCodeDataUrl } from '@/utils/nativeModules/utils'

const errorMessage = (reason: unknown) => {
  const code = reason instanceof Error ? reason.message : ''
  if (code == 'login_required') return '未识别到有效登录凭证，请使用汽水音乐 App 扫码，或粘贴包含 sessionid 的完整 Cookie'
  if (code == 'restricted') return '平台请求过于频繁，请稍后再试'
  if (code == 'network') return '网络连接失败，请检查网络后重试'
  if (code == 'credential_storage') return '凭证保存失败，请确认已安装最新版本后重试'
  return '连接失败，请稍后重试'
}

export default ({ onConnected }: { onConnected: () => void }) => {
  const theme = useTheme()
  const { width } = useWindowDimensions()
  const [revision, setRevision] = useState(0)
  const [qr, setQr] = useState<QishuiQr & { image: string }>()
  const [message, setMessage] = useState('正在获取二维码…')
  const [loading, setLoading] = useState(true)
  const [method, setMethod] = useState<'qr' | 'cookie'>('qr')
  const [credential, setCredential] = useState('')
  const [saving, setSaving] = useState(false)
  const mounted = useRef(false)
  const savingRef = useRef(false)
  const size = Math.min(260, Math.max(160, width - 80))

  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  const finishLogin = async(cookie: string) => {
    await saveQishuiSession(cookie)
    invalidateMusicAccountVerification('qs')
    invalidateMusicAccountProfile('qs')
    notifyMusicAccountChange('qs')
    if (mounted.current) {
      setMessage('登录成功')
      onConnected()
    }
  }

  useEffect(() => {
    if (method != 'qr') {
      setLoading(false)
      setMessage('粘贴包含 sessionid / sid_tt 的完整 Cookie，仅保存在本机')
      return
    }
    const controller = new AbortController()
    let timer: ReturnType<typeof setTimeout> | undefined
    let active = true
    const start = async() => {
      setLoading(true)
      setQr(undefined)
      setMessage('正在获取二维码…')
      let code: QishuiQr
      let image: string
      try {
        code = await createQishuiQrLogin(controller.signal)
        image = await generateQrCodeDataUrl(code.scanUrl, 480)
      } catch {
        if (active) { setLoading(false); setMessage('二维码加载失败，请刷新重试') }
        return
      }
      if (!active) return
      setQr({ ...code, image })
      setLoading(false)
      setMessage('请使用已登录的汽水音乐 App 扫码并确认登录')
      const poll = async() => {
        if (!active) return
        if (Date.now() >= code.expiresAt) {
          setMessage('二维码已过期，请刷新')
          return
        }
        if (AppState.currentState != 'active') {
          timer = setTimeout(() => { void poll() }, 2000)
          return
        }
        try {
          const result = await pollQishuiQrLogin(code.token, controller.signal)
          if (!active) return
          if (result.status == 'expired') {
            setMessage(result.message || '二维码已过期，请刷新')
            return
          }
          if (result.status == 'confirmed' && result.cookie) {
            try {
              await finishLogin(result.cookie)
            } catch (error) {
              if (active) setMessage(errorMessage(error))
            }
            return
          }
          setMessage(result.message || (result.status == 'scanned' ? '已扫码，请在手机上确认' : '等待扫码…'))
          if (result.status == 'failed') return
        } catch (error) {
          if (!active) return
          if (error instanceof Error && error.message == 'cancelled') return
          setMessage(errorMessage(error))
        }
        if (active) timer = setTimeout(() => { void poll() }, 2000)
      }
      void poll()
    }
    void start()
    return () => {
      active = false
      controller.abort()
      clearTimeout(timer)
    }
  }, [revision, method, onConnected])

  const connectCookie = async(overrideText?: string) => {
    if (savingRef.current) return
    savingRef.current = true
    setSaving(true)
    const selected = normalizeQishuiCookie(overrideText ?? credential)
    try {
      await verifyQishuiCookie(selected)
      if (!mounted.current) return
      await finishLogin(selected)
      if (mounted.current) setCredential('')
    } catch (error) {
      if (!mounted.current) return
      setMessage(errorMessage(error))
    } finally {
      savingRef.current = false
      if (mounted.current) setSaving(false)
    }
  }

  return <ScrollView contentContainerStyle={styles.container}>
    <Text size={20} style={styles.title}>汽水音乐登录</Text>
    <Text size={13} color={theme['q-text-secondary']} style={styles.tip}>登录后可选择自己的歌单导入 Q-music</Text>
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {(['qr', 'cookie'] as const).map(value => <Button
        key={value}
        disabled={saving}
        accessibilityState={{ selected: value == method }}
        onPress={() => { setMethod(value); setMessage('') }}
        style={[styles.refresh, { backgroundColor: method == value ? theme['q-surface-tint'] : 'transparent' }]}
      >
        <Text color={theme['q-accent-text']}>{value == 'qr' ? '扫码登录' : 'Cookie 登录'}</Text>
      </Button>)}
    </View>
    {method == 'cookie' ? <View style={{ alignSelf: 'stretch', gap: 12, marginTop: 16 }}>
      <Button disabled={saving} onPress={() => {
        void Clipboard.getString().then(clip => {
          const text = clip.trim()
          if (!mounted.current) return
          if (!text) { setMessage('剪贴板为空，请先复制汽水音乐 Cookie'); return }
          setCredential(text)
          void connectCookie(text)
        }).catch(() => { if (mounted.current) setMessage('无法读取剪贴板，请手动粘贴') })
      }} style={[styles.refresh, { backgroundColor: theme['q-accent'] }]}>
        <Text style={{ fontWeight: '600' }} color={theme['q-on-accent']}>{saving ? '正在验证…' : '从剪贴板一键粘贴并登录'}</Text>
      </Button>
      <Input
        secureTextEntry
        value={credential}
        onChangeText={setCredential}
        autoCapitalize="none"
        autoCorrect={false}
        editable={!saving}
        placeholder="sessionid=…; sessionid_ss=…"
        accessibilityLabel="汽水音乐 Cookie"
        clearBtn
      />
      <Text size={12} color={theme['q-text-secondary']}>支持粘贴 qishui.com 完整 Cookie（至少包含 sessionid、sessionid_ss、sid_tt 或 sid_guard）。仅向汽水音乐官方验证，并加密保存在本机。</Text>
      <Button disabled={saving || !credential.trim()} onPress={() => { void connectCookie() }} style={[styles.refresh, { backgroundColor: theme['q-surface-tint'] }]}>
        <Text style={{ fontWeight: '600' }} color={theme['q-accent-text']}>{saving ? '正在验证…' : '验证并登录'}</Text>
      </Button>
    </View> : <>
      <View style={[styles.code, { width: size, height: size }]}>
        {qr ? <Image source={{ uri: qr.image }} style={{ width: size, height: size }} resizeMode="contain" accessibilityLabel="汽水音乐登录二维码" /> : <ActivityIndicator color={theme['q-accent']} />}
      </View>
      <Text size={14} accessibilityLiveRegion="polite" style={styles.tip}>{message}</Text>
      <Button disabled={loading} onPress={() => { setRevision(value => value + 1) }} style={[styles.refresh, { backgroundColor: theme['q-surface-tint'] }]}>
        <Text color={theme['q-accent-text']}>刷新二维码</Text>
      </Button>
      <Text size={12} color={theme['q-text-secondary']} style={styles.tip}>电脑端登录只支持已登录的汽水音乐 App 扫码，不能用抖音直接扫。同一手机可先截图，再用汽水音乐 App 扫一扫识别相册中的二维码；没有汽水音乐 App 时可改用 Cookie 登录。</Text>
    </>}
    {method == 'cookie' ? <Text size={13} accessibilityLiveRegion="polite" style={styles.tip}>{message}</Text> : null}
  </ScrollView>
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 18, paddingBottom: 24 },
  title: { fontWeight: '600', marginBottom: 8 },
  tip: { textAlign: 'center', lineHeight: 21, marginVertical: 10 },
  code: { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  refresh: { borderRadius: 12, minHeight: 44, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center' },
})
