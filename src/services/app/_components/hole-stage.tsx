'use client'

import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { boreView, clampStep, holeLine, type HoleSpec, type HoleTool, type Reference } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './hole-stage.module.css'

const STEP = 5

/** 벽에 뚫린 구멍. 옆의 그림과 언제나 같은 비율이고, 벽이 두꺼우면 안쪽이 깊어진다. */
export function HoleStage({
  hole,
  tool,
  reference,
  intro = false,
  className,
  onDiameter,
}: {
  hole: HoleSpec
  tool: Pick<HoleTool, 'min' | 'max'>
  /** 크기를 짐작하게 옆에 두는 그림. */
  reference?: Reference
  /** 처음 열릴 때 선을 긋고 한 번 뚫는다. */
  intro?: boolean
  className?: string
  /** 주면 구멍 가장자리의 손잡이를 끌 수 있다. */
  onDiameter?(diameter: number): void
}) {
  const bore = useRef<HTMLDivElement>(null)
  const { diameter } = hole
  const view = boreView(hole)

  function follow(event: PointerEvent<HTMLSpanElement>) {
    const box = bore.current!.getBoundingClientRect()
    const reach = Math.hypot(
      event.clientX - (box.left + box.width / 2),
      event.clientY - (box.top + box.height / 2),
    )
    onDiameter!(clampStep((reach * 2 * diameter) / box.width, tool.min, tool.max, STEP))
  }

  return (
    <div
      className={cn(styles.stage, className)}
      role="img"
      aria-label={`${holeLine(hole)}${reference ? `, 옆에 ${reference.name}` : ''}`}
      style={
        {
          '--max': tool.max,
          '--d': diameter,
          '--k': view.scale,
          '--sx': view.x,
          '--sy': view.y,
        } as CSSProperties
      }
      data-intro={intro}
    >
      <div className={styles.field}>
        <div className={styles.hole}>
          <div ref={bore} className={styles.bore}>
            <div className={styles.far}>
              <img src="/site/sky.webp" width={1100} height={1100} alt="" draggable="false" fetchPriority="high" />
              <i className={styles.plug} />
            </div>
          </div>
          <i className={styles.mark} />
          <p className={styles.dim}>
            <span>
              Ø<b>{diameter}</b>
              <small>mm</small>
            </span>
          </p>
          {reference ? (
            <img
              key={reference.id}
              className={styles.reference}
              src={reference.image.url}
              width={reference.image.width}
              height={reference.image.height}
              alt=""
              draggable="false"
              style={{ '--tall': reference.height } as CSSProperties}
            />
          ) : null}
          {/* 키보드와 화면 읽기는 아래 줄자가 맡는다. */}
          {onDiameter ? (
            <span
              className={styles.grip}
              aria-hidden="true"
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerMove={(event) => {
                if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
