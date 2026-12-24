'use client'

import { PlusIcon, XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { HOLE_LIMIT, holeLine, siteCopy } from '@/lib/site'
import { useHole } from '@/services/app/_components'
import styles from './contact.module.css'

/** 맞춘 크기들. 누르면 그 구멍을 다시 고친다. */
export function HoleList() {
  const { holes, active, current, actions } = useHole()
  if (!holes.length) return null
  return (
    <ul className={styles.list}>
      {holes.map((hole, index) => (
        <li key={index} data-active={index === active}>
          <Button
            variant="plain"
            size="none"
            aria-pressed={index === active}
            onClick={() => actions.select(index)}
          >
            <i style={{ width: `${Math.max(10, Math.min(40, hole.diameter / 9))}px` }} />
            {holeLine(hole)}
          </Button>
          <Button
            variant="plain"
            size="none"
            aria-label={`${holeLine(hole)} 빼기`}
            onClick={() => actions.remove(index)}
          >
            <XIcon />
          </Button>
        </li>
      ))}
      {holes.length < HOLE_LIMIT ? (
        <li>
          <Button variant="plain" size="none" onClick={() => actions.add({ ...current, count: 1 })}>
            <PlusIcon />
            {siteCopy.hole.add}
          </Button>
        </li>
      ) : null}
    </ul>
  )
}
