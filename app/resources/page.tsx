import type { Metadata } from 'next'
import { generateMetadata as genMeta } from '@/lib/metadata'
import { ResourcesHero } from '@/components/sections/resources/ResourcesHero'
import { Guides } from '@/components/sections/resources/Guides'
import { Conditions } from '@/components/sections/resources/Conditions'
import { NewPatientFAQ, newPatientFaqSchema } from '@/components/sections/resources/NewPatientFAQ'
import { ResourcesCTA } from '@/components/sections/resources/ResourcesCTA'
import { ScrollDivider } from '@/components/ui/ScrollDivider'

export const metadata: Metadata = genMeta({
  title: 'Patient Resources — New Patient Guides & FAQs',
  description:
    'Download intake forms, understand functional pathology, and prepare for your first consultation with Dr James Whitfield. Resources for new and existing patients.',
  path: '/resources',
})

export default function ResourcesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newPatientFaqSchema) }}
      />

      <ResourcesHero />

      <ScrollDivider />

      <Guides />

      <Conditions />

      <ScrollDivider />

      <NewPatientFAQ />

      <ResourcesCTA />
    </>
  )
}
