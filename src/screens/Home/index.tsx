import { useEffect } from 'react'
import PageContent from '@/components/PageContent'
import { setComponentId } from '@/core/common'
import { COMPONENT_IDS } from '@/config/constant'
import Vertical from './Vertical'
import { navigations } from '@/navigation'
import settingState from '@/store/setting/state'
import AppUpdateModal from '@/components/AppUpdateModal'
import { checkAndPromptUpdate } from '@/utils/appUpdate'


interface Props {
  componentId: string
}


export default ({ componentId }: Props) => {
  useEffect(() => {
    setComponentId(COMPONENT_IDS.home, componentId)
    // eslint-disable-next-line react-hooks/exhaustive-deps

    if (settingState.setting['player.startupPushPlayDetailScreen']) {
      navigations.pushPlayDetailScreen(componentId, true)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      void checkAndPromptUpdate().catch(() => {})
    }, 1200)
    return () => { clearTimeout(timer) }
  }, [])

  return (
    <PageContent>
      <Vertical />
      <AppUpdateModal />
    </PageContent>
  )
}
