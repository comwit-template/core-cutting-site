'use client'

import type { CSSProperties } from 'react'
import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type Reference } from '@/lib/site'
import { cn } from '@/lib/utils'
import { useHole } from './use-hole'
import styles from './hole-options.module.css'

const words = siteCopy.hole

/** 자주 쓰는 크기. 누르면 구멍이 그 지름으로 바뀐다. */
export function HolePresets({ className }: { className?: string }) {
  const { tool, current, actions } = useHole()
  return (
    <ul className={cn(styles.presets, className)}>
      {tool.presets.map(({ name, diameter }) => (
        <li key={`${name}-${diameter}`}>
          <Button
            variant="plain"
            size="none"
            aria-pressed={diameter === current.diameter}
            onClick={() => actions.change({ ...current, diameter })}
          >
            {name} <b>{diameter}</b>
          </Button>
        </li>
      ))}
    </ul>
  )
}

/** 벽 두께. 단추의 막대가 실제 두께에 견준 폭이다. */
export function ThicknessPicker() {
  const { tool, current, actions } = useHole()
  const thickest = Math.max(...tool.thicknesses)
  return (
    <div role="group" aria-label={words.thickness} className={styles.thickness}>
      {tool.thicknesses.map((thickness) => (
        <Button
          key={thickness}
          variant="plain"
          size="none"
          aria-pressed={thickness === current.thickness}
          aria-label={`${words.thickness} ${thickness}mm`}
          onClick={() => actions.change({ ...current, thickness })}
        >
          <i style={{ '--t': thickness / thickest } as CSSProperties} />
          {thickness}
        </Button>
      ))}
    </div>
  )
}

export function CountStepper() {
  const { current, actions } = useHole()
  const set = (count: number) => actions.change({ ...current, count })
  return (
    <div role="group" aria-label={words.count} className={styles.count}>
      <Button variant="plain" size="none" aria-label="하나 빼기" disabled={current.count <= 1} onClick={() => set(current.count - 1)}>
        <MinusIcon />
      </Button>
      <output>{current.count}</output>
      <Button variant="plain" size="none" aria-label="하나 더하기" disabled={current.count >= 99} onClick={() => set(current.count + 1)}>
        <PlusIcon />
      </Button>
    </div>
  )
}

/** 구멍 옆에 둘 그림을 바꾼다. 하나뿐이면 고를 것이 없다. */
export function ReferencePicker({
  items,
  value,
  onChange,
}: {
  items: Reference[]
  value: string
  onChange(id: string): void
}) {
  if (items.length < 2) return null
  return (
    <div role="group" aria-label="옆에 둘 그림" className={styles.references}>
      {items.map((item) => (
        <Button
          key={item.id}
          variant="plain"
          size="none"
          aria-pressed={item.id === value}
          aria-label={`${item.name}과 비교하기`}
          title={item.name}
          onClick={() => onChange(item.id)}
        >
          <img src={item.image.thumb ?? item.image.url} width={item.image.width} height={item.image.height} alt="" />
        </Button>
      ))}
    </div>
  )
}
