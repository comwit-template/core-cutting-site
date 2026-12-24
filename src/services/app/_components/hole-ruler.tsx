'use client'

import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { clampStep, rulerMarks, siteCopy } from '@/lib/site'
import { useHole } from './use-hole'
import styles from './hole-ruler.module.css'

const STEP = 5

/** 밀어서 지름을 고르는 줄자. 눈금 하나가 10mm 다. */
export function HoleRuler() {
  const { tool, current, actions } = useHole()
  const { min, max } = tool
  const at = (value: number) => `${((value - min) / (max - min)) * 100}%`
  const ticks = Array.from({ length: Math.floor(max / 10) - Math.ceil(min / 10) + 1 }, (_, index) => {
    const mark = (Math.ceil(min / 10) + index) * 10
    return `M${mark} 0v${mark % 100 ? (mark % 50 ? 9 : 14) : 20}`
  }).join('')
  const change = (diameter: number) =>
    actions.change({ ...current, diameter: clampStep(diameter, min, max, STEP) })
  return (
    <div className={styles.ruler}>
      <Button
        variant="plain"
        size="none"
        aria-label={`${siteCopy.hole.diameter} 줄이기`}
        disabled={current.diameter <= min}
        onClick={() => change(current.diameter - STEP)}
      >
        <MinusIcon />
      </Button>
      <div className={styles.tape}>
        <div aria-hidden="true">
          <svg viewBox={`${min} 0 ${max - min} 20`} preserveAspectRatio="none">
            <path d={ticks} vectorEffect="non-scaling-stroke" />
          </svg>
          {rulerMarks(min, max).map((mark) => (
            <span key={mark} style={{ left: at(mark) }}>
              {mark}
            </span>
          ))}
        </div>
        <Input
          type="range"
          bare
          min={min}
          max={max}
          step={STEP}
          value={current.diameter}
          aria-label={siteCopy.hole.diameter}
          aria-valuetext={`${current.diameter}mm`}
          onChange={(event) => change(Number(event.target.value))}
        />
      </div>
      <Button
        variant="plain"
        size="none"
        aria-label={`${siteCopy.hole.diameter} 늘리기`}
        disabled={current.diameter >= max}
        onClick={() => change(current.diameter + STEP)}
      >
        <PlusIcon />
      </Button>
    </div>
  )
}
