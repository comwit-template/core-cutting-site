'use client'

import Link from 'next/link'
import { workLine, type WorkView } from '@/lib/site'
import { PeekPhoto } from './peek-photo'

export function WorkCard({ work }: { work: WorkView }) {
  return (
    <Link href={`/works/${work.id}`} className="group block outline-offset-8">
      <PeekPhoto work={work} />
      <h3 className="type-heading mt-[0.7em] underline-offset-[0.28em] group-hover:underline group-hover:decoration-safety group-hover:decoration-2">
        {work.title}
      </h3>
      <p className="mt-1 text-[clamp(15px,1.05vw,17px)] font-medium text-dust">{workLine(work)}</p>
    </Link>
  )
}
