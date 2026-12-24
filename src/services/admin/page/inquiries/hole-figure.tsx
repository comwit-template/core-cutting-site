'use client'

import { type HoleSpec } from '@/lib/site'

const GAP = 40
const HAND = { width: 104, height: 190 }

/** 손님이 맞춘 구멍을 손바닥과 같은 비율로 나란히 그린다. */
export function HoleFigure({ holes }: { holes: HoleSpec[] }) {
  const tall = Math.max(HAND.height, ...holes.map((hole) => hole.diameter))
  const width = holes.reduce((sum, hole) => sum + hole.diameter + GAP, HAND.width)
  const leftOf = (index: number) =>
    holes.slice(0, index).reduce((sum, hole) => sum + hole.diameter + GAP, HAND.width + GAP)
  return (
    <svg
      viewBox={`-4 -4 ${width + 8} ${tall + 8}`}
      className="max-h-44 w-full"
      role="img"
      aria-label={`손바닥 옆에 놓은 구멍 ${holes.length}가지`}
    >
      <image
        href="/site/compare/hand-s.webp"
        x={0}
        y={tall - HAND.height}
        width={HAND.width}
        height={HAND.height}
      />
      {holes.map(({ diameter }, index) => (
        <circle
          key={index}
          cx={leftOf(index) + diameter / 2}
          cy={tall - diameter / 2}
          r={diameter / 2}
          fill="var(--card)"
          stroke="var(--brand)"
          strokeWidth={3}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
