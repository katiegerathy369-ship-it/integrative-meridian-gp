import type { Metadata } from 'next'
import { generateMetadata as genMeta, siteConfig } from '@/lib/metadata'
import { HeroSection } from '@/components/sections/HeroSection'
import { CredibilityBar } from '@/components/sections/CredibilityBar'
import { ProblemSection } from '@/components/sections/ProblemSection'
import { ServicesPreview } from '@/components/sections/ServicesPreview'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { Testimonials } from '@/components/sections/Testimonials'
import { FAQ, faqSchema } from '@/components/sections/FAQ'
import { CTASection } from '@/components/sections/CTASection'
import { ScrollDivider } from '@/components/ui/ScrollDivider'
import { generateLocalBusinessSchema } from '@/lib/utils'

export const metadata: Metadata = genMeta({
  title: 'Integrative GP Sydney',
  description:
    'Finally get answers, not just normal results. Dr James Whitfield combines Western medicine with functional and meridian-based approaches in Surry Hills, Sydney. Book a consultation.',
  path: '/',
})

const localBusinessSchema = generateLocalBusinessSchema({
  name: siteConfig.name,
  url: siteConfig.url,
  suburb: 'Surry Hills',
  state: 'NSW',
  postcode: '2010',
  specialty: 'Integrative Medicine',
})

export default function HomePage() {
  return (
    <div className="relative">
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HeroSection />

      <CredibilityBar />

      <ScrollDivider />

      <ProblemSection />

      <ServicesPreview />

      <ScrollDivider />

      <AboutPreview />

      <ScrollDivider />

      <Testimonials />

      <FAQ />

      <CTASection />
    </div>
  )
}
