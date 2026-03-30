import type { Metadata } from 'next'
import { generateMetadata as genMeta, siteConfig } from '@/lib/metadata'
import { ServicesHero } from '@/components/sections/services/ServicesHero'
import { ServicesGrid } from '@/components/sections/services/ServicesGrid'
import { Process } from '@/components/sections/services/Process'
import { Pricing } from '@/components/sections/services/Pricing'
import { ServicesFAQ, servicesFaqSchema } from '@/components/sections/services/ServicesFAQ'
import { ServicesCTA } from '@/components/sections/services/ServicesCTA'
import { ScrollDivider } from '@/components/ui/ScrollDivider'

export const metadata: Metadata = genMeta({
  title: 'Functional Medicine Doctor Sydney',
  description:
    'Comprehensive functional pathology, hormonal health, gut testing, and medical acupuncture. Dr James Whitfield investigates what standard GPs miss. Book a consultation.',
  path: '/services',
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: siteConfig.name,
  url: `${siteConfig.url}/services`,
  medicalSpecialty: 'Integrative Medicine',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Integrative Medicine Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: 'Comprehensive Initial Consultation',
          description: '75-minute in-depth consultation covering full medical history, functional pathology review, and meridian assessment.',
        },
        price: '380',
        priceCurrency: 'AUD',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: 'Comprehensive Functional Health Package',
          description: 'Initial consultation, DUTCH hormone panel, GI-MAP, comprehensive pathology, and 2 follow-up consults.',
        },
        price: '1450',
        priceCurrency: 'AUD',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'MedicalProcedure',
          name: 'Medical Acupuncture',
          description: 'Standalone or integrated meridian-based treatment session.',
        },
        price: '150',
        priceCurrency: 'AUD',
      },
    ],
  },
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqSchema) }}
      />

      <ServicesHero />

      <ScrollDivider />

      <ServicesGrid />

      <Process />

      <ScrollDivider />

      <Pricing />

      <ServicesFAQ />

      <ServicesCTA />
    </>
  )
}
