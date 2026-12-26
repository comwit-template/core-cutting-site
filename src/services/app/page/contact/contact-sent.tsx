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
    [form.works.label, sent.works.join(', ')],
    ...sent.holes.map((hole, index) => [index ? '' : form.holes.label, holeLine(hole)]),
    [form.cut.label, sent.cut],
    [form.surface.label, sent.surface],
    [form.area.label, sent.area],
    [form.date.label, sent.wantedDate ? dayLabel(sent.wantedDate) : form.date.unknown],
    [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
    [form.note.label, sent.note],
    [form.phone.label, sent.phone],
  ].filter(([, value]) => value)
  return (
    <div className="max-w-[820px]">
      <h2 ref={title} tabIndex={-1} className="type-title outline-none">
        {sampleSite ? '문의는 접수되지 않았습니다.' : '견적 문의를 접수했습니다.'}
      </h2>
      <p className="type-body mt-[0.8em]">
        {sampleSite
          ? '입력한 내용과 사진은 업체에 전송되지 않았습니다.'
          : '남겨 주신 번호로 연락드리겠습니다.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[17px] font-bold text-destructive-strong">
          사진 {sent.failedPhotos}장을 {sampleSite ? '읽지 못했습니다.' : '첨부하지 못했습니다. 통화할 때 알려 주세요.'}
        </p>
      ) : null}
      <dl className="mt-9 border-t border-ink text-[18px]">
        {rows.map(([label, value]) => (
          <div key={`${label}-${value}`} className="flex justify-between gap-6 border-b border-ink/15 py-3.5">
            <dt className="shrink-0 text-dust">{label}</dt>
            <dd className="min-w-0 text-right font-extrabold wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${plateButton({ tone: 'soft' })} mt-9`}
        onClick={onReset}
      >
        새 문의 작성
      </Button>
    </div>
  )
}
