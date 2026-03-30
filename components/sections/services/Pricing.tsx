'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const consultations = [
  {
    name: 'Comprehensive Initial Consultation',
    price: '$380',
    duration: '75 min',
    description: 'Full medical history, functional pathology review, meridian assessment, and personalised treatment direction.',
    featured: true,
  },
  {
    name: 'Follow-up Consultation',
    price: '$180',
    duration: '30 min',
    description: 'Review of results, protocol refinement, and ongoing care.',
    featured: false,
  },
  {
    name: 'Extended Follow-up',
    price: '$250',
    duration: '45 min',
    description: 'For complex cases requiring more time to review results and adjust protocols.',
    featured: false,
  },
  {
    name: 'Telehealth Initial Consultation',
    price: '$320',
    duration: '75 min',
    description: 'Full initial consultation via video. Available nationally across Australia.',
    featured: false,
  },
  {
    name: 'Medical Acupuncture',
    price: '$150',
    duration: '45 min',
    description: 'Standalone session or integrated into your treatment protocol.',
    featured: false,
  },
]

const packages = [
  {
    name: 'Comprehensive Functional Health Package',
    price: '$1,450',
    includes: 'Initial consultation, DUTCH hormone panel, GI-MAP stool analysis, comprehensive pathology, 2 follow-up consults with full written protocol.',
  },
  {
    name: 'Hormonal & Metabolic Reset',
    price: '$980',
    includes: 'Initial consultation, DUTCH Complete, advanced thyroid panel, 2 follow-ups, written protocol.',
  },
  {
    name: 'Gut Health Deep Dive',
    price: '$890',
    includes: 'Initial consultation, GI-MAP, Microba Insight, organic acids, 2 follow-ups, written protocol.',
  },
]

export function Pricing() {
  return (
    <section className="section-padding" aria-labelledby="pricing-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-4"
          >
            Transparent pricing
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="pricing-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-4 max-w-2xl"
          >
            Clear fees. No surprises.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-muted leading-relaxed mb-12 md:mb-16 max-w-xl"
          >
            All consultation fees are listed below. Functional pathology
            costs are additional and discussed before any tests are ordered.
          </motion.p>

          {/* Consultations */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h3 className="font-heading text-xl text-primary mb-8">Consultations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {consultations.map((item) => (
                <div
                  key={item.name}
                  className={`group p-7 md:p-8 rounded-sm border transition-all duration-300 ${
                    item.featured
                      ? 'border-accent bg-primary text-[#F7F4EF] shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1'
                      : 'border-sand/80 bg-white shadow-sm hover:shadow-md hover:border-accent/40 hover:-translate-y-1'
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <span className={`font-heading text-3xl ${item.featured ? 'text-[#F7F4EF]' : 'text-primary'}`}>
                      {item.price}
                    </span>
                    <span className={`text-xs font-body font-medium uppercase tracking-wider ${item.featured ? 'text-accent' : 'text-muted/50'}`}>
                      {item.duration}
                    </span>
                  </div>
                  <div className={`h-px w-full mb-4 ${item.featured ? 'bg-[#F7F4EF]/10' : 'bg-sand/50'}`} />
                  <p className={`text-sm font-body font-medium mb-2 ${item.featured ? 'text-accent' : 'text-primary'}`}>
                    {item.name}
                  </p>
                  <p className={`text-sm leading-relaxed ${item.featured ? 'text-[#F7F4EF]/60' : 'text-muted'}`}>
                    {item.description}
                  </p>
                  {item.featured && (
                    <Button
                      href="/contact"
                      size="sm"
                      id="services-hero-cta"
                      className="mt-6 w-full bg-accent text-white hover:bg-[#9A7209] border-transparent"
                    >
                      Book this consultation
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Packages */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-heading text-xl text-primary mb-8">Investigation packages</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="group p-7 md:p-8 rounded-sm border border-sand/80 bg-white shadow-sm hover:shadow-md hover:border-accent/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="font-heading text-3xl text-primary block mb-2">
                    {pkg.price}
                  </span>
                  <div className="h-px w-full bg-sand/50 mb-4" />
                  <p className="text-sm font-body font-medium text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                    {pkg.name}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    {pkg.includes}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
