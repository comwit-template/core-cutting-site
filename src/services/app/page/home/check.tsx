'use client'

import { useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 뚫기 전에 확인할 것. 구조 안전을 보장하는 말은 쓰지 않는다. */
export function Check() {
  const { check } = useContent()
  return (
    <section className={styles.check}>
      <img
        src={check.image.url}
        width={check.image.width}
        height={check.image.height}
        alt=""
        loading="lazy"
      />
      <div>
        <h2 className="type-title">{check.title}</h2>
        <p className="type-body mt-[0.9em]">{check.body}</p>
        <ul>
          {check.items.map((item) => (
            <li key={item} className="type-heading">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
