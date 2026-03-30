'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

export function ResourcesCTA() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="resources-cta-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-16 bg-accent/40 origin-center mx-auto mb-10"
          />

          <motion.h2
            id="resources-cta-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h1 text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Have a question?<br />
            Book a call.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-base text-[#F7F4EF]/60 leading-relaxed mb-10 mx-auto max-w-lg"
          >
            If you&rsquo;re unsure whether integrative medicine is right
            for your situation, a consultation is the best way to find out.
            Dr Whitfield will review your case and advise honestly.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Button
              href="/contact"
              size="lg"
              id="resources-cta"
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
