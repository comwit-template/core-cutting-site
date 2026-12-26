'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { coreWeight, siteCopy, weightLabel } from '@/lib/site'
import {
  CountStepper,
  HolePresets,
  HoleRuler,
  HoleStage,
  plateButton,
  ReferencePicker,
  ThicknessPicker,
  useContent,
  useHole,
} from '@/services/app/_components'
import styles from './home.module.css'

/** 구멍 크기 맞춰 보기. 줄자를 밀면 벽의 구멍이 옆의 손바닥과 같은 비율로 커진다. */
export function Size() {
  const { services } = useContent()
  const { tool, current, works, actions } = useHole()
  const references = tool.references.filter((item) => item.shown)
  const [beside, setBeside] = useState(references[0].id)
  const drilling = services.find((service) => service.diameter !== null)
  return (
    <section id="size" className={styles.size}>
      <div className={styles.words}>
        <h2 className="type-hero">{siteCopy.titles.size}</h2>
        <p className="type-title">{siteCopy.size}</p>
      </div>
      <HoleStage
        className={styles.stage}
        hole={current}
        tool={tool}
        reference={references.find((item) => item.id === beside)}
        onDiameter={(diameter) => actions.change({ ...current, diameter })}
      />
      <div className={styles.beside}>
        <ReferencePicker items={references} value={beside} onChange={setBeside} />
      </div>
      <div className={styles.options}>
        <div>
          <p>{siteCopy.hole.thickness} (mm)</p>
          <ThicknessPicker />
        </div>
        <div>
          <p>{siteCopy.hole.count}</p>
          <CountStepper />
        </div>
      </div>
      <div className={styles.ask}>
        {/* 여기까지 와서 누르면 보이는 크기를 고른 것으로 본다. */}
        <Link
          href="/contact"
          className={plateButton()}
          onClick={() => {
            actions.change(current)
            if (!works.length) actions.ask(drilling?.title ?? null)
          }}
        >
          {siteCopy.hole.ask}
          <ArrowRightIcon />
        </Link>
        <p role="status">
          <span>
            {siteCopy.hole.weight} <b>{weightLabel(coreWeight(current, tool.density))}</b>
          </span>
          <span>{tool.note}</span>
        </p>
      </div>
      <div className={styles.tape}>
        <HoleRuler />
        <HolePresets />
      </div>
    </section>
  )
}
