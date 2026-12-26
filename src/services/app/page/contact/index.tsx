'use client'

import { useState } from 'react'
import { PhoneIcon } from '@comwit/ui/icons'
import { coreWeight, siteCopy, weightLabel } from '@/lib/site'
import { HoleStage, useContent, useHole } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company, services } = useContent()
  const { tool, current, works, actions } = useHole()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  const [sizeUnknown, setSizeUnknown] = useState(false)
  const selected = inquiry.sent?.works ?? works
  const service = services.find((item) => selected.includes(item.title))
  const drilling = services.some((item) => selected.includes(item.title) && item.diameter !== null)
  const shown = inquiry.sent ? inquiry.sent.holes[0] : drilling && !sizeUnknown ? current : null
  return (
    <div className={styles.page}>
      <header>
        <h1>
          <span className="type-hero block">{siteCopy.titles.contact}</span>
          <span className="type-heading mt-[0.6em] block">{siteCopy.nav.contact}</span>
        </h1>
        {shown ? (
          <HoleStage
            className={styles.stage}
            hole={shown}
            tool={tool}
            reference={tool.references.find((item) => item.shown)}
            onDiameter={
              inquiry.sent ? undefined : (diameter) => actions.change({ ...current, diameter })
            }
          />
        ) : (
          <img className={styles.stage} src={(service ?? services[0]).image.url} alt={service?.title ?? ''} />
        )}
        <div>
          <a href={`tel:${company.phone}`}>
            <PhoneIcon />
            {company.phone}
          </a>
          <p>
            {shown ? <>{siteCopy.hole.weight} <b>{weightLabel(coreWeight(shown, tool.density))}</b></> : null}
            <span>{tool.note}</span>
          </p>
        </div>
      </header>
      <div className={styles.paper}>
        {inquiry.sent ? (
          <ContactSent
            sent={inquiry.sent}
            onReset={() => {
              setSizeUnknown(false)
              inquiry.actions.reset()
            }}
          />
        ) : (
          <ContactForm sizeUnknown={sizeUnknown} setSizeUnknown={setSizeUnknown} />
        )}
      </div>
    </div>
  )
}
