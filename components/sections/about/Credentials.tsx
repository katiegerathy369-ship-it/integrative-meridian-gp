'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const credentials = [
  {
    title: 'MBBS',
    detail: 'Bachelor of Medicine, Bachelor of Surgery',
  },
  {
    title: 'FRACGP',
    detail: 'Fellow of the Royal Australian College of General Practitioners',
  },
  {
    title: 'IFM Certified',
    detail: 'Institute for Functional Medicine Certified Practitioner',
  },
  {
    title: 'ACNEM Member',
    detail: 'Australasian College of Nutritional & Environmental Medicine',
  },
  {
    title: 'Medical Acupuncture',
    detail: 'American Academy of Medical Acupuncture (AAMA)',
  },
  {
    title: '15+ Years',
    detail: 'Clinical experience in integrative and functional medicine',
  },
]

export function Credentials() {
  return (
    <section className="section-padding" aria-labelledby="credentials-heading">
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
            Qualifications & credentials
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="credentials-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-12 md:mb-16 max-w-2xl"
          >
            The clinical foundation behind<br className="hidden md:block" />
            every consultation.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {credentials.map((cred, i) => (
              <motion.div
                key={cred.title}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-l-2 border-accent/50 pl-6"
              >
                <p className="font-heading text-xl font-normal text-primary mb-1">
                  {cred.title}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {cred.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
