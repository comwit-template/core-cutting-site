'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { dayLabel, holeLine, siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { plateButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'

const { form } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center' })
  }, [])
  const rows = [
    ['작업', sent.works.join(', ')],
    ...sent.holes.map((hole, index) => [index ? '' : form.holes.label, holeLine(hole)]),
    [form.cut.label, sent.cut],
    ['작업할 곳', sent.surface],
    [form.area.label, sent.area],
    [form.date.label, sent.wantedDate ? dayLabel(sent.wantedDate) : form.date.unknown],
    [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
    [form.note.label, sent.note],
    [form.phone.label, sent.phone],
  ].filter(([, value]) => value)
  return (
    <div className="max-w-[820px]">
      <h2 ref={title} tabIndex={-1} className="type-title outline-none">
        {sampleSite ? '이렇게 접수돼요.' : '문의를 받았어요.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '견본 홈페이지라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
          : '적어 주신 번호로 연락드릴게요.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[17px] font-bold text-destructive-strong">
          사진 {sent.failedPhotos}장은 올리지 못했어요. 통화할 때 알려 주세요.
        </p>
      ) : null}
      <dl className="mt-9 border-t-[1.5px] border-ink text-[18px]">
        {rows.map(([label, value]) => (
          <div key={`${label}-${value}`} className="flex justify-between gap-6 border-b border-ink/15 py-3.5">
            <dt className="shrink-0 text-dust">{label}</dt>
            <dd className="text-right font-extrabold">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${plateButton({ tone: 'soft' })} mt-9`}
        onClick={onReset}
      >
        다른 문의 하기
      </Button>
    </div>
  )
}
