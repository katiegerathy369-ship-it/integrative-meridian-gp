'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function PhilosophyQuote() {
  return (
    <section className="section-padding" aria-label="Philosophy">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="block font-heading text-6xl text-accent/30 leading-none mb-6"
            aria-hidden="true"
          >
            &ldquo;
          </motion.span>

          <motion.blockquote
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <p className="font-heading text-h2 font-light italic text-primary leading-[1.3] tracking-[-0.02em] mb-8">
              The body doesn&rsquo;t produce symptoms without reason.
              Every presentation is a signal. My job is to find what
              it&rsquo;s signalling — and address it at the source.
            </p>
          </motion.blockquote>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <div className="h-px w-12 bg-accent/40 mx-auto mb-5" />
            <p className="text-sm font-body font-medium text-primary">
              Dr James Whitfield
            </p>
            <p className="text-xs text-muted mt-1">
              MBBS · FRACGP · IFM Certified · AAMA
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
