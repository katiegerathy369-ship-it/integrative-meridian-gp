'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

export function ResourcesHero() {
  return (
    <section className="bg-primary pt-28 md:pt-36 pb-16 md:pb-24" aria-labelledby="resources-headline">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="eyebrow text-accent mb-4"
          >
            Patient resources
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/60 origin-left mb-6"
          />

          <motion.h1
            id="resources-headline"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-display text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Understand your health<br />
            before your appointment.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-lg text-[#F7F4EF]/60 leading-relaxed max-w-lg"
          >
            Guides, condition overviews, and preparation materials
            to help you get the most from your consultation with
            Dr Whitfield.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
