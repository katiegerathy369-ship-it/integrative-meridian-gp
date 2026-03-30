'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function MidPageCTA() {
  return (
    <section className="py-12 md:py-16" aria-label="Book a consultation">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-10 border border-sand/60 rounded-sm"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <p className="font-heading text-xl md:text-2xl font-light text-primary leading-snug mb-1">
              Ready to investigate further?
            </p>
            <p className="text-sm text-muted">
              No referral required. Initial consultations are 75 minutes.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="flex-shrink-0 w-full md:w-auto">
            <Button
              href="/contact"
              size="md"
              variant="primary"
              id="about-mid-cta"
              className="w-full md:w-auto"
            >
              Book an initial consultation
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
