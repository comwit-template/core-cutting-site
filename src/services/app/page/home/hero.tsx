'use client'

import Link from 'next/link'
import { ArrowDownIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { plateButton, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 첫 화면. 벽에 원 하나가 열리고, 그 원이 넓어지며 빛이 든 방이 드러난다. 처음 한 번만 움직인다. */
export function Hero() {
  const { hero, company } = useContent()
  return (
    <section className={styles.hero}>
      <picture>
        <source
          media="(max-width: 800px)"
          srcSet={hero.tall.url}
          width={hero.tall.width}
          height={hero.tall.height}
        />
        <img
          src={hero.image.url}
          width={hero.image.width}
          height={hero.image.height}
          alt=""
          fetchPriority="high"
        />
      </picture>
      <h1 className="type-mega">
        <span>{hero.headline[0]}</span> <span>{hero.headline[1]}</span>
      </h1>
      <p className={styles.intro}>
        {hero.body}
        <span>{company.area}</span>
      </p>
      <div>
        <Link href="/contact" className={plateButton()}>
          {siteCopy.nav.contact}하기
          <ArrowRightIcon />
        </Link>
        <a href="#size">
          구멍 지름 비교
          <ArrowDownIcon />
        </a>
      </div>
    </section>
  )
}
