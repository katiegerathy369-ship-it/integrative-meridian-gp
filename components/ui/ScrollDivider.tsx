'use client'

import { motion } from 'framer-motion'

// ─── ANIMATED SECTION DIVIDER ──────────────────────────────────
// Gold line that flows in from the left as it enters the viewport.
// Replaces static <div className="h-px w-full bg-accent/20" />.

export function ScrollDivider() {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="h-px w-full bg-accent/20 origin-left"
    />
  )
}
