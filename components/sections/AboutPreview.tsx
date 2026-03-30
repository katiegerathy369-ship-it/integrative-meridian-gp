'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ParallaxImage } from '@/components/ui/ParallaxImage'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const credentials = [
  'MBBS',
  'FRACGP',
  'IFM Certified Practitioner',
  'ACNEM Member',
  'Medical Acupuncture (AAMA)',
]

export function AboutPreview() {
  return (
    <section className="section-padding" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Photo — parallax */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden relative">
              <ParallaxImage
                src="/images/about.jpg"
                alt="Dr James Whitfield reviewing patient notes at his integrative medicine consultation desk in Surry Hills"
                width={1066}
                height={1600}
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
                parallaxAmount={30}
              />
            </div>
          </motion.div>

          {/* Text */}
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
              Your practitioner
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="about-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-6"
            >
              Dr. James Whitfield
            </motion.h2>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="space-y-4 text-muted leading-[1.75] mb-8"
            >
              <p>
                Dr Whitfield is one of the only GPs in Sydney who holds both
                FRACGP certification and formal medical acupuncture qualifications —
                meaning he can order the full suite of conventional and functional
                pathology and integrate meridian-based treatment in a single
                clinical framework.
              </p>
              <p>
                Patients receive the diagnostic rigour of a specialist GP and
                the whole-system perspective of an integrative practitioner,
                without having to see multiple providers or reconcile conflicting advice.
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {credentials.map((cred) => (
                <span
                  key={cred}
                  className="inline-block px-3 py-1.5 text-xs text-primary/70 border border-sand/80 rounded-sm"
                >
                  {cred}
                </span>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
              <Link
                href="/about"
                id="about-cta"
                className="inline-flex items-center gap-2 text-accent text-sm font-body font-medium hover:text-primary transition-colors"
              >
                Learn more about Dr Whitfield
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
