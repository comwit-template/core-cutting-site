'use client'

import type { WorkView } from '@/lib/site'
import styles from './photo-hole.module.css'

/** 목록에 쓰는 전후 사진. 가운데 구멍으로 작업 후가 보이고, 가리키면 구멍이 활짝 열린다. */
export function PeekPhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  return (
    <div className={`${styles.photo} ${styles.peek}`}>
      {[work.photos[0], work.photos.at(-1)!].map(({ label, image }) => (
        <img
          key={image.url}
          src={image.thumb ?? image.url}
          width={image.width}
          height={image.height}
          alt={`${work.title} ${label}`}
          loading="lazy"
        />
      ))}
      <i aria-hidden="true" />
    </div>
  )
}
