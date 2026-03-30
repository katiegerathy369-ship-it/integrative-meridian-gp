'use client'

import { motion } from 'framer-motion'

const credentials = [
  { label: 'RACGP Member', sublabel: 'Fellowship certified' },
  { label: '15+ Years in Practice', sublabel: 'Evidence-informed care' },
  { label: 'Functional Medicine Certified', sublabel: 'IFM trained' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function CredibilityBar() {
  return (
    <section className="bg-primary" aria-label="Credentials">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 md:py-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0"
        >
          {credentials.map((cred, i) => (
            <motion.div
              key={cred.label}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className={`text-center py-5 md:py-0 ${
                i < credentials.length - 1
                  ? 'border-b md:border-b-0 md:border-r border-accent/20'
                  : ''
              }`}
            >
              <p className="font-heading text-lg md:text-xl font-light text-[#F7F4EF] mb-1">
                {cred.label}
              </p>
              <p className="text-xs text-[#F7F4EF]/40 tracking-wide">
                {cred.sublabel}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
