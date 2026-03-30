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

export function ApproachHero() {
  return (
    <section
      className="relative min-h-[60vh] flex items-center overflow-hidden"
      aria-labelledby="approach-headline"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/acupuncture.jpg"
          alt="Medical acupuncture needle insertion — precision meridian-based treatment by Dr James Whitfield"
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
            The approach
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/60 origin-left mb-6"
          />

          <motion.h1
            id="approach-headline"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-display text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Evidence-based.<br />
            Whole-person.<br />
            Thorough.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-lg text-[#F7F4EF]/70 leading-relaxed max-w-lg"
          >
            Three clinical disciplines. One practitioner.
            A framework built to find what others have missed.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
