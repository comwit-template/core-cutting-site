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

/** 첫 화면이 곧 콘크리트 벽이다. 줄자를 밀면 벽의 구멍이 옆의 손바닥과 같은 비율로 커진다. */
export function Hero() {
  const { company, hero, services } = useContent()
  const { tool, current, isPicked, works, actions } = useHole()
  const references = tool.references.filter((item) => item.shown)
  const [beside, setBeside] = useState(references[0].id)
  const drilling = services.find((service) => service.diameter !== null)
  return (
    <section className={styles.hero}>
      <div className={styles.words}>
        <h1 className="type-hero">
          <span>{hero.headline[0]}</span> <span>{hero.headline[1]}</span>
        </h1>
        <p>{company.area}</p>
      </div>
      <HoleStage
        className={styles.stage}
        hole={current}
        tool={tool}
        reference={references.find((item) => item.id === beside)}
        intro
        onDiameter={(diameter) => actions.change({ ...current, diameter })}
      />
      <div className={styles.beside}>
        <ReferencePicker items={references} value={beside} onChange={setBeside} />
      </div>
      <div className={styles.options}>
        <div>
          <p>{siteCopy.hole.thickness}</p>
          <ThicknessPicker />
        </div>
        <div>
          <p>{siteCopy.hole.count}</p>
          <CountStepper />
        </div>
      </div>
      <div className={styles.ask}>
        <Link
          href="/contact"
          className={plateButton()}
          onClick={() => {
            if (isPicked && !works.length) actions.ask(drilling?.title ?? null)
          }}
        >
          {isPicked ? siteCopy.hole.ask : siteCopy.nav.contact}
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
