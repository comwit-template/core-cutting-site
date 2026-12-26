'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRightIcon, PhoneIcon } from '@comwit/ui/icons'
import { holeLine, siteCopy, type SiteContent } from '@/lib/site'
import { plateButton, useContent, useHole } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 맞춘 크기를 들고 문의로 갈 때 함께 골라 둘 작업. */
const drilling = ({ services }: SiteContent) =>
  services.find((service) => service.diameter !== null)?.title ?? null

/** 모바일에서 언제나 누를 수 있는 전화와 문의. */
export function CallDock() {
  const pathname = usePathname()
  const content = useContent()
  const { isPicked, current, works, actions } = useHole()
  const { company } = content
  const isContact = pathname === '/contact'
  return (
    <div className={styles.dock} data-only={isContact ? 'call' : undefined}>
      <a href={`tel:${company.phone}`} aria-label={`${company.phone}로 전화하기`}>
        <PhoneIcon />
        {isContact ? company.phone : '전화'}
      </a>
      {isContact ? null : (
        <Link
          href="/contact"
          onClick={() => {
            if (isPicked && !works.length) actions.ask(drilling(content))
          }}
        >
          {isPicked ? (
            <>
              <b>Ø{current.diameter}mm</b> 이 크기로 문의
            </>
          ) : (
            siteCopy.nav.contact
          )}
        </Link>
      )}
    </div>
  )
}

/** 넓은 화면에서 크기를 맞추면 따라다니는 막대. 첫 화면과 문의에는 이미 큰 구멍이 있다. */
export function CarryBar() {
  const pathname = usePathname()
  const content = useContent()
  const { isPicked, current, holes, works, actions } = useHole()
  if (!isPicked || pathname === '/' || pathname === '/contact') return null
  return (
    <div className={styles.carry}>
      <p>
        Ø{current.diameter}mm
        <small>
          {holeLine(current).split(' · ').slice(1).join(' · ')}
          {holes.length > 1 ? ` 외 ${holes.length - 1}가지` : ''}
        </small>
      </p>
      <Link
        href="/contact"
        className={plateButton()}
        onClick={() => {
          if (!works.length) actions.ask(drilling(content))
        }}
      >
        {siteCopy.hole.ask}
        <ArrowRightIcon />
      </Link>
    </div>
  )
}
