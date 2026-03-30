import type { Metadata } from 'next'
import { generateMetadata as genMeta } from '@/lib/metadata'
import { ApproachHero } from '@/components/sections/approach/ApproachHero'
import { Framework } from '@/components/sections/approach/Framework'
import { TestingTools } from '@/components/sections/approach/TestingTools'
import { Differentiator } from '@/components/sections/approach/Differentiator'
import { PatientJourney } from '@/components/sections/approach/PatientJourney'
import { ApproachCTA } from '@/components/sections/approach/ApproachCTA'
import { ScrollDivider } from '@/components/ui/ScrollDivider'

export const metadata: Metadata = genMeta({
  title: 'Our Approach — Integrative Medicine Framework',
  description:
    'Western medicine precision meets functional pathology and medical acupuncture. Discover how Dr James Whitfield investigates root causes that standard GPs miss.',
  path: '/approach',
})

export default function ApproachPage() {
  return (
    <>
      <ApproachHero />

      <ScrollDivider />

      <Framework />

      <TestingTools />

      <ScrollDivider />

      <Differentiator />

      <PatientJourney />

      <ScrollDivider />

      <ApproachCTA />
    </>
  )
}
