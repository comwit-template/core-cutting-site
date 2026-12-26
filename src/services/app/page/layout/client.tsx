'use client'

import { useEffect } from 'react'
import { useHoleState } from '@/services/app/state/hole'
import { useSite } from '@/services/app/state/site'
import styles from '@/services/app/_components/site.module.css'
import { CallDock, CarryBar } from './call-dock'
import { Footer } from './footer'
import { Header } from './header'

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  const site = useSite((state) => ({ content: state.content.suspend() }))
  const hole = useHoleState((state) => ({ actions: state.actions }))
  // 서버가 그린 화면과 맞춘 뒤에 이 탭에서 맞추던 크기를 되살린다.
  useEffect(() => hole.actions.restore(), [hole.actions])
  // 실제 모드로 바꿨는데 견본을 옮기지 않은 경우뿐이다. open-site 스킬의 순서를 지키면 나오지 않는다.
  if (!site.content.data)
    return (
      <main className="grid min-h-dvh place-items-center bg-wall px-6 text-center text-ink">
        <h1 className="type-title">현재 사이트를 준비하고 있습니다.</h1>
      </main>
    )
  return (
    <div className={styles.site} id="top">
      <Header />
      <main>{children}</main>
      <CarryBar />
      <Footer />
      <CallDock />
    </div>
  )
}
