'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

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

export function ServicesHero() {
  return (
    <section
      className="relative min-h-[60vh] flex items-center overflow-hidden"
      aria-labelledby="services-headline"
    >
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <Image
          src="/images/clinic.jpg"
          alt="The Integrative Meridian GP consultation room in Surry Hills — where thorough clinical investigation begins"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2B4B]/90 via-[#1B2B4B]/60 via-45% to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full pt-28 md:pt-32 pb-16 md:pb-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="eyebrow text-accent mb-4"
          >
            Services
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/60 origin-left mb-6"
          />

          <motion.h1
            id="services-headline"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-display text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Integrative care for<br />
            complex presentations.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-lg text-[#F7F4EF]/70 leading-relaxed max-w-lg"
          >
            Functional pathology, hormonal assessment, gut health testing,
            and medical acupuncture — coordinated by one practitioner
            who investigates until the root cause is found.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
