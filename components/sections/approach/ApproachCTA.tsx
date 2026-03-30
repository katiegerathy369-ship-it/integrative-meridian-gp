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

export function ApproachCTA() {
  return (
    <section className="section-padding" aria-labelledby="approach-cta-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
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
            className="mb-10"
          >
            <span className="block font-heading text-4xl text-accent/30 leading-none mb-3" aria-hidden="true">
              &ldquo;
            </span>
            <p className="font-heading text-lg md:text-xl font-light italic text-primary/80 leading-[1.5] mb-4 max-w-lg mx-auto">
              I&rsquo;d been managing my autoimmune condition with medication for four years.
              Dr Whitfield addressed the root drivers and within six months my inflammatory
              markers had dropped significantly.
            </p>
            <footer className="text-xs text-muted/50">
              S.L., 47, Sydney
            </footer>
          </motion.blockquote>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-16 bg-accent/40 origin-center mx-auto mb-10"
          />

          <motion.h2
            id="approach-cta-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h1 text-primary leading-[1.1] tracking-[-0.02em] mb-5"
          >
            Ready to be heard?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-muted leading-relaxed mb-10 mx-auto max-w-lg"
          >
            The first step is a 75-minute consultation where Dr Whitfield
            listens to your full story, reviews everything, and builds a
            plan. No referral required.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Button
              href="/contact"
              size="lg"
              variant="primary"
              id="approach-cta"
              className="w-full sm:w-auto"
            >
              Book an initial consultation
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-6 text-xs text-muted/40"
          >
            Surry Hills, Sydney · Telehealth available nationally
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
