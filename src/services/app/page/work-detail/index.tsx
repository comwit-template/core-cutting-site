'use client'

import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { holeLine, siteCopy } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { ComparePhoto, HoleStage, plateButton, useContent } from '@/services/app/_components'
import site from '@/services/app/_components/site.module.css'
import { useHoleState } from '@/services/app/state/hole'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const router = useRouter()
  const { hole: tool, services } = useContent()
  const picked = useHoleState((state) => ({ actions: state.actions }))
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />

  const between = item.photos.slice(1, -1)
  // 기록에 적힌 작업 이름이 지금 작업 종류에 있을 때만 문의에 함께 담는다.
  const kind = services.find((service) => service.title === item.kind)?.title ?? null
  return (
    <article>
      <header className={styles.head}>
        <Link href="/works">
          <ArrowLeftIcon />
          {siteCopy.nav.works}
        </Link>
        <h1 className="text-[clamp(32px,3.8vw,62px)] leading-[1.25] font-medium tracking-[-0.05em]">{item.title}</h1>
        <p>
          {item.area} · {item.space}
        </p>
      </header>
      <div className={site.floor}>
        <div className={styles.photo}>
          <ComparePhoto work={item} />
        </div>
        <section className={styles.body}>
          <div>
            <p className="text-[clamp(18px,1.45vw,23px)] leading-[1.75] font-medium">
              {item.summary}
            </p>
            <dl>
              <div>
                <dt>{siteCopy.work.kind}</dt>
                <dd>{item.kind}</dd>
              </div>
              <div>
                <dt>{siteCopy.work.size}</dt>
                <dd>{[item.hole && holeLine(item.hole), item.cut].filter(Boolean).join(', ')}</dd>
              </div>
              <div>
                <dt>{siteCopy.work.days}</dt>
                <dd>{item.days}일</dd>
              </div>
            </dl>
          </div>
          <div>
            {item.hole ? (
              <HoleStage
                className={styles.hole}
                hole={item.hole}
                tool={{ min: tool.min, max: Math.max(220, item.hole.diameter) }}
                reference={tool.references.find((reference) => reference.shown)}
              />
            ) : null}
            <Button
              variant="plain"
              size="none"
              className={`${plateButton()} w-full justify-between!`}
              onClick={() => {
                picked.actions.ask(kind, item.hole)
                router.push('/contact')
              }}
            >
              {item.hole ? '이 크기로 문의' : '이 작업으로 문의'}
              <ArrowRightIcon />
            </Button>
          </div>
        </section>
        {between.map(({ label, image }) => (
          <figure key={image.url} className={styles.between}>
            <img
              src={image.url}
              alt={`${item.title} ${label}`}
              width={image.width}
              height={image.height}
              loading="lazy"
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className="px-(--gutter) py-[12vw]">
      <h1 className="type-title">현장 기록을 찾을 수 없습니다.</h1>
      <Link href="/works" className={`${plateButton()} mt-[1.6em]`}>
        {siteCopy.nav.works} 보기
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <div className={styles.head}>
        <div className="mt-11 h-[clamp(38px,4.5vw,78px)] w-3/5 bg-ink/10" />
        <div className="mt-4 h-6 w-2/5 bg-ink/10" />
      </div>
      <div className={site.floor}>
        <div className={`${styles.photo} aspect-[4/3] bg-ink/10`} />
      </div>
    </div>
  )
}
