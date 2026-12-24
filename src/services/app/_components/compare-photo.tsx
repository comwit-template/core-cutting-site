'use client'

import { useState, type CSSProperties, type PointerEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import type { WorkView } from '@/lib/site'
import styles from './photo-hole.module.css'

/** 사진을 다 덮는 크기, 들여다보는 크기, 닫은 크기. */
const SIZES = { before: 0, lens: 30, after: 145 } as const

/** 작업 전 사진에 뚫린 둥근 구멍으로 작업 후를 들여다본다. 끌면 구멍이 따라오고, 단추로 전체를 본다. */
export function ComparePhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  const [view, setView] = useState<keyof typeof SIZES>('lens')
  const [spot, setSpot] = useState({ x: 50, y: 50 })
  const before = work.photos[0]
  const after = work.photos.at(-1)!

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const at = (point: number, start: number, size: number) =>
      Math.min(100, Math.max(0, ((point - start) / size) * 100))
    setSpot({
      x: at(event.clientX, box.left, box.width),
      y: at(event.clientY, box.top, box.height),
    })
    setView('lens')
  }

  return (
    <div>
      <div
        className={`${styles.photo} ${styles.lens}`}
        style={{ '--r': SIZES[view], '--x': `${spot.x}%`, '--y': `${spot.y}%` } as CSSProperties}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          follow(event)
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
        }}
      >
        {[before, after].map(({ label, image }) => (
          <img
            key={image.url}
            src={image.url}
            width={image.width}
            height={image.height}
            alt={`${work.title} ${label}`}
            draggable="false"
          />
        ))}
        <i aria-hidden="true" />
      </div>
      <div role="group" aria-label="전후 비교" className={styles.switch}>
        {(['before', 'lens', 'after'] as const).map((name) => (
          <Button
            key={name}
            variant="plain"
            size="none"
            aria-pressed={view === name}
            onClick={() => setView(name)}
          >
            {{ before: before.label, lens: '구멍으로 보기', after: after.label }[name]}
          </Button>
        ))}
      </div>
    </div>
  )
}
