import type { Metadata } from 'next'
import { generateMetadata as genMeta, siteConfig } from '@/lib/metadata'
import { AboutHero } from '@/components/sections/about/AboutHero'
import { Credentials } from '@/components/sections/about/Credentials'
import { Story } from '@/components/sections/about/Story'
import { ApproachPillars } from '@/components/sections/about/ApproachPillars'
import { PhilosophyQuote } from '@/components/sections/about/PhilosophyQuote'
import { MidPageCTA } from '@/components/sections/about/MidPageCTA'
import { AboutCTA } from '@/components/sections/about/AboutCTA'
import { ScrollDivider } from '@/components/ui/ScrollDivider'

export const metadata: Metadata = genMeta({
  title: 'Dr James Whitfield — Integrative GP Sydney',
  description:
    'MBBS, FRACGP, IFM Certified. Dr James Whitfield combines Western medicine precision with functional pathology and medical acupuncture in Surry Hills. Book a consultation.',
  path: '/about',
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dr James Whitfield',
  jobTitle: 'Integrative General Practitioner',
  description:
    'Integrative GP combining Western medicine with functional pathology and medical acupuncture for complex chronic presentations.',
  url: `${siteConfig.url}/about`,
  worksFor: {
    '@type': 'MedicalBusiness',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surry Hills',
    addressRegion: 'NSW',
    addressCountry: 'AU',
  },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'MBBS' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'FRACGP' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'IFM Certified Practitioner' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'Medical Acupuncture (AAMA)' },
  ],
  knowsAbout: [
    'Integrative Medicine',
    'Functional Medicine',
    'Medical Acupuncture',
    'Functional Pathology',
    'Meridian Assessment',
  ],
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <AboutHero />

      <ScrollDivider />

      <Credentials />

      <ScrollDivider />

      <Story />

      <MidPageCTA />

      <ApproachPillars />

      <ScrollDivider />

      <PhilosophyQuote />

      <AboutCTA />
    </>
  )
}
