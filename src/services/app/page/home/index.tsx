'use client'

import { Check } from './check'
import { Hero } from './hero'
import { Services } from './services'
import { Size } from './size'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Size />
      <Services />
      <Works />
      <Check />
    </>
  )
}
