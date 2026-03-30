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

export function ServicesCTA() {
  return (
    <section className="bg-primary section-padding relative overflow-hidden" aria-labelledby="services-cta-heading">
      <div className="absolute inset-0">
        <Image
          src="/images/acupuncture.jpg"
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
          {/* Trust signal */}
          <motion.blockquote
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="block font-heading text-4xl text-accent/30 leading-none mb-3" aria-hidden="true">
              &ldquo;
            </span>
            <p className="font-heading text-lg md:text-xl font-light italic text-[#F7F4EF]/80 leading-[1.5] mb-4 max-w-lg mx-auto">
              After three years of being told my results were normal,
              Dr Whitfield found what everyone else had missed.
            </p>
            <footer className="text-xs text-[#F7F4EF]/40">
              M.T., 41, Sydney
            </footer>
          </motion.blockquote>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-16 bg-accent/40 origin-center mx-auto mb-10"
          />

          <motion.h2
            id="services-cta-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h1 text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Start with a consultation.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-base text-[#F7F4EF]/60 leading-relaxed mb-10 mx-auto max-w-lg"
          >
            75 minutes. Thorough investigation. Clear plan.
            No referral required. In-clinic or telehealth.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Button
              href="/contact"
              size="lg"
              id="services-cta"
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
