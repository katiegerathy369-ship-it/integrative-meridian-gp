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

const comparisons = [
  {
    conventional: 'Standard blood panel (10–15 markers)',
    integrative: 'Comprehensive functional pathology (50–100+ markers targeted to your presentation)',
  },
  {
    conventional: '10–15 minute consultation',
    integrative: '75-minute initial investigation with full history and meridian assessment',
  },
  {
    conventional: 'Symptom management with medication',
    integrative: 'Root cause identification with multi-system protocol',
  },
  {
    conventional: '"Your results are normal"',
    integrative: '"Here\'s what your results actually mean, and here\'s the plan"',
  },
  {
    conventional: 'Referral to separate specialists',
    integrative: 'Western medicine, functional pathology, and acupuncture coordinated by one practitioner',
  },
]

export function Differentiator() {
  return (
    <section className="section-padding" aria-labelledby="diff-heading">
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
            The difference
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="diff-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-14 md:mb-20 max-w-2xl"
          >
            What changes when your GP<br className="hidden md:block" />
            actually investigates.
          </motion.h2>

          {/* Comparison table */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            {/* Headers */}
            <div className="grid grid-cols-2 gap-6 md:gap-12 pb-4 border-b border-sand/60 mb-0">
              <p className="text-[0.6rem] font-body font-medium uppercase tracking-[0.15em] text-muted/50">
                Conventional approach
              </p>
              <p className="text-[0.6rem] font-body font-medium uppercase tracking-[0.15em] text-accent">
                Integrative approach
              </p>
            </div>

            {comparisons.map((row, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="grid grid-cols-2 gap-6 md:gap-12 py-5 md:py-6 border-b border-sand/40 group hover:bg-white/50 transition-colors duration-200 -mx-4 px-4 rounded-sm"
              >
                <p className="text-sm text-muted/60 leading-relaxed">
                  {row.conventional}
                </p>
                <p className="text-sm text-primary leading-relaxed font-body">
                  {row.integrative}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
