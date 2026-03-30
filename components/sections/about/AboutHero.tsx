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

const credentials = [
  'MBBS',
  'FRACGP',
  'IFM Certified',
  'ACNEM',
  'Medical Acupuncture (AAMA)',
]

export function AboutHero() {
  return (
    <section
      className="relative min-h-[85vh] flex items-center overflow-hidden"
      aria-labelledby="about-headline"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/consultation.jpg"
          alt="Dr James Whitfield consulting with a patient at his integrative medicine practice in Surry Hills, Sydney"
          fill
          className="object-cover object-[center_20%]"
          priority
          sizes="100vw"
        />
        {/* Navy gradient — solid left, fading right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2B4B]/90 via-[#1B2B4B]/60 via-45% to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full pt-28 md:pt-32 pb-16 md:pb-24">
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
            About Dr Whitfield
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/60 origin-left mb-6"
          />

          <motion.h1
            id="about-headline"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-display text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            A different kind<br />
            of doctor.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-lg text-[#F7F4EF]/70 leading-relaxed max-w-lg mb-8"
          >
            Integrative GP. Functional medicine practitioner.
            Medical acupuncturist. Over a decade of resolving what
            conventional medicine couldn&rsquo;t explain.
          </motion.p>

          {/* Credentials — high contrast on navy */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-2"
          >
            {credentials.map((cred) => (
              <span
                key={cred}
                className="inline-block px-3 py-1.5 text-[0.65rem] font-body font-medium uppercase tracking-[0.08em] text-[#F7F4EF] bg-[#F7F4EF]/10 border border-[#F7F4EF]/20 rounded-sm backdrop-blur-sm"
              >
                {cred}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
