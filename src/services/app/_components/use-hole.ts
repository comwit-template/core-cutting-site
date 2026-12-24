'use client'

import { useSyncExternalStore } from 'react'
import { useHoleState } from '@/services/app/state/hole'
import { useContent } from './use-content'

const never = () => () => {}

/** 지금 벽에 보이는 구멍. 아직 손대지 않았으면 관리자가 정한 처음 크기를 보여 준다. */
export function useHole() {
  const { hole: tool } = useContent()
  const state = useHoleState((s) => ({
    holes: s.holes,
    active: s.active,
    works: s.works,
    actions: s.actions,
  }))
  // 서버가 그린 모습과 맞춘 뒤에 이 탭에 남은 크기를 보여 준다.
  const hydrated = useSyncExternalStore(never, () => true, () => false)
  const holes = hydrated ? state.holes : []
  const active = Math.min(state.active, Math.max(0, holes.length - 1))
  return {
    tool,
    holes,
    active,
    current: holes[active] ?? tool.start,
    /** 손님이 직접 맞췄는지. */
    isPicked: holes.length > 0,
    works: hydrated ? state.works : [],
    actions: state.actions,
  }
}
