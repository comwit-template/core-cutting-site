'use client'

import { PhoneIcon } from '@comwit/ui/icons'
import { coreWeight, siteCopy, weightLabel } from '@/lib/site'
import { HoleStage, useContent, useHole } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company } = useContent()
  const { tool, current, actions } = useHole()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  // 보낸 뒤에도 방금 맞춘 구멍이 벽에 그대로 있다.
  const shown = inquiry.sent?.holes[0] ?? current
  return (
    <div className={styles.page}>
      <header>
        <h1>
          <span className="type-hero block">{siteCopy.titles.contact}</span>
          <span className="type-heading mt-[0.6em] block">{siteCopy.nav.contact}</span>
        </h1>
        <HoleStage
          className={styles.stage}
          hole={shown}
          tool={tool}
          reference={tool.references.find((item) => item.shown)}
          onDiameter={
            inquiry.sent ? undefined : (diameter) => actions.change({ ...current, diameter })
          }
        />
        <div>
          <a href={`tel:${company.phone}`}>
            <PhoneIcon />
            {company.phone}
          </a>
          <p>
            {siteCopy.hole.weight} <b>{weightLabel(coreWeight(shown, tool.density))}</b>
            <span>{tool.note}</span>
          </p>
        </div>
      </header>
      <div className={styles.paper}>
        {inquiry.sent ? (
          <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
        ) : (
          <ContactForm />
        )}
      </div>
    </div>
  )
}
