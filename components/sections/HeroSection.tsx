'use client'

import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'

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
  'Medical Acupuncture',
]

export function HeroSection() {
  const prefersReduced = useReducedMotion()
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  // Only animate after client-side mount — prevents invisible content on SSR
  const shouldAnimate = hasMounted && !prefersReduced

  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/consultation.jpg"
          alt="Dr James Whitfield in his integrative medicine practice in Surry Hills, Sydney"
          fill
          className="object-cover object-[center_20%]"
          priority
          sizes="100vw"
        />
        {/* Navy gradient — solid left, fading right to reveal image */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2B4B]/95 via-[#1B2B4B]/70 via-50% to-[#1B2B4B]/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full pt-28 md:pt-36 pb-16 md:pb-24">
        <motion.div
          variants={stagger}
          initial={shouldAnimate ? 'hidden' : false}
          animate="visible"
          className="max-w-xl"
        >
          {/* Eyebrow + gold line */}
          <motion.p
            variants={shouldAnimate ? fadeUp : undefined}
            transition={{ duration: 0.5 }}
            className="eyebrow text-accent mb-4"
          >
            Integrative Medicine · Surry Hills, Sydney
          </motion.p>

          <motion.div
            variants={shouldAnimate ? lineReveal : undefined}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/60 origin-left mb-6"
          />

          {/* H1 */}
          <motion.h1
            id="hero-headline"
            variants={shouldAnimate ? fadeUp : undefined}
            transition={{ duration: 0.6 }}
            className="font-heading text-display text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Medicine that treats<br />
            the whole person.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={shouldAnimate ? fadeUp : undefined}
            transition={{ duration: 0.5 }}
            className="text-lg text-[#F7F4EF]/70 leading-relaxed max-w-lg mb-8"
          >
            Western medicine precision meets functional pathology
            and meridian-based care — for patients who want answers,
            not just management.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={shouldAnimate ? fadeUp : undefined}
            transition={{ duration: 0.5 }}
            className="mb-3"
          >
            <Button
              href="/contact"
              size="lg"
              id="hero-primary-cta"
              className="bg-accent text-white hover:bg-[#9A7209] border-transparent w-full sm:w-auto"
            >
              Book an initial consultation
            </Button>
          </motion.div>

          <motion.p
            variants={shouldAnimate ? fadeUp : undefined}
            transition={{ duration: 0.4 }}
            className="text-xs text-[#F7F4EF]/40 tracking-wide mb-10"
          >
            In-clinic Surry Hills · Telehealth available nationally
          </motion.p>

          {/* Credentials — pill badges like About page */}
          <motion.div
            variants={shouldAnimate ? fadeUp : undefined}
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
