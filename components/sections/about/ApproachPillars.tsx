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

const pillars = [
  {
    number: '01',
    title: 'Investigate thoroughly',
    description:
      'Every consultation begins with a rigorous clinical investigation. Comprehensive functional pathology — not just standard bloods — combined with detailed history, lifestyle assessment, and meridian evaluation. The goal is a complete picture, not a partial one.',
  },
  {
    number: '02',
    title: 'Identify the root cause',
    description:
      'Symptoms are signals, not diagnoses. Advanced testing — DUTCH hormones, GI-MAP, organic acids, genetic markers — reveals the underlying drivers that standard panels miss. No guesswork. No assumptions. Evidence-informed answers.',
  },
  {
    number: '03',
    title: 'Treat the whole system',
    description:
      'A personalised protocol that draws on Western medicine, functional interventions, and meridian-based treatment simultaneously. Targeted supplementation, dietary strategy, medical acupuncture, and lifestyle recalibration — coordinated by one practitioner.',
  },
]

export function ApproachPillars() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="pillars-heading">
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
            className="eyebrow text-accent mb-4"
          >
            Clinical approach
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="pillars-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-12 md:mb-16 max-w-2xl"
          >
            Three principles that guide<br className="hidden md:block" />
            every patient interaction.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.number}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="block font-heading text-4xl text-accent/30 mb-4">
                  {pillar.number}
                </span>
                <h3 className="font-heading text-xl font-normal text-[#F7F4EF] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#F7F4EF]/55 leading-[1.8]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
