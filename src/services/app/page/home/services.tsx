'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 작업마다 벽에 다른 모양의 구멍이 나 있고, 그 안으로 작업 모습이 보인다. */
export function Services() {
  const { services } = useContent()
  return (
    <section className={styles.services}>
      <div className={styles.head}>
        <h2 className="type-hero">{siteCopy.titles.services}</h2>
        <p className="type-title">{siteCopy.nav.services}</p>
      </div>
      <ul>
        {services.map(({ title, image, shape }, index) => (
          <li key={title} data-shape={shape}>
            <Link href={`/services#s${index + 1}`}>
              <span className={styles.opening}>
                {/* 배관 구멍은 사진 한 장을 세 구멍으로 나눠 본다. */}
                {Array.from({ length: shape === 'pipes' ? 3 : 1 }, (_, part) => (
                  <i key={part}>
                    <img
                      src={image.url}
                      alt=""
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      style={{ '--part': part } as CSSProperties}
                    />
                  </i>
                ))}
              </span>
              <h3 className="type-heading">{title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
