'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

export function AboutCTA() {
  return (
    <section className="bg-primary section-padding relative overflow-hidden" aria-labelledby="about-cta-heading">
      {/* Subtle background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/consultation.jpg"
          alt=""
          fill
          className="object-cover opacity-10"
          sizes="100vw"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Trust signal — testimonial above CTA */}
          <motion.blockquote
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span
              className="block font-heading text-4xl text-accent/30 leading-none mb-3"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <p className="font-heading text-lg md:text-xl font-light italic text-[#F7F4EF]/80 leading-[1.5] mb-4 max-w-lg mx-auto">
              He was the only one who treated me as a whole person
              rather than a set of symptoms.
            </p>
            <footer className="text-xs text-[#F7F4EF]/40">
              R.K., 38, Sydney
            </footer>
          </motion.blockquote>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-16 bg-accent/40 origin-center mx-auto mb-10"
          />

          <motion.h2
            id="about-cta-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h1 text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Book a consultation with<br className="hidden sm:block" />
            Dr Whitfield.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-base text-[#F7F4EF]/60 leading-relaxed mb-10 mx-auto max-w-lg"
          >
            75 minutes. A thorough investigation. A clear plan.
            No referral required.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Button
              href="/contact"
              size="lg"
              id="about-cta"
              className="bg-accent text-white hover:bg-[#9A7209] border-transparent w-full sm:w-auto"
            >
              Book an initial consultation
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-6 text-xs text-[#F7F4EF]/30"
          >
            Surry Hills, Sydney · Telehealth available nationally
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
