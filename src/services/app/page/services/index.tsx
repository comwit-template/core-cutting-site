'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { PageTitle, plateButton, useContent, useHole } from '@/services/app/_components'
import site from '@/services/app/_components/site.module.css'
import { Check } from '../home/check'
import styles from './services.module.css'

export default function ServicesPage() {
  const { services } = useContent()
  const { current, isPicked, actions } = useHole()
  return (
    <>
      <PageTitle title={siteCopy.titles.services}>{siteCopy.nav.services}</PageTitle>
      <div className={site.floor}>
        {services.map(({ title, body, image, diameter }, index) => (
          <section key={title} id={`s${index + 1}`} className={styles.row}>
            <img
              src={image.url}
              alt={title}
              width={image.width}
              height={image.height}
              loading={index ? 'lazy' : 'eager'}
            />
            <div>
              <h2 className="type-title">{title}</h2>
              <p className="type-body mt-[0.8em]">{body}</p>
              {/* 여기서 고른 작업과 크기도 문의까지 따라간다. 이미 맞춘 크기는 바꾸지 않는다. */}
              <Link
                href="/contact"
                className={`${plateButton()} mt-8 max-[800px]:w-full`}
                onClick={() =>
                  actions.ask(title, diameter && !isPicked ? { ...current, diameter } : null)
                }
              >
                {diameter ? '천공 치수 선택하기' : '절단 견적 문의'}
                <ArrowRightIcon />
              </Link>
            </div>
          </section>
        ))}
      </div>
      <Check />
    </>
  )
}
