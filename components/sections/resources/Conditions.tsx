'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const conditions = [
  {
    title: 'Chronic Fatigue & Post-Viral Syndromes',
    description:
      'When exhaustion persists despite adequate sleep — investigating cortisol dysregulation, mitochondrial function, post-viral inflammation, and nutrient depletion.',
    keywords: 'Fatigue, Long COVID, post-viral, adrenal dysfunction',
  },
  {
    title: 'Thyroid & Hormonal Health',
    description:
      'Beyond TSH — comprehensive thyroid panels, DUTCH hormone testing, and metabolic assessment for unexplained weight changes, mood disruption, and energy loss.',
    keywords: 'Thyroid, hormones, DUTCH, metabolic health',
  },
  {
    title: 'Gut Health & Digestive Conditions',
    description:
      'Root cause investigation of IBS, SIBO, dysbiosis, and gut-brain dysfunction using GI-MAP, Microba Insight, and organic acids testing.',
    keywords: 'IBS, SIBO, gut microbiome, GI-MAP',
  },
  {
    title: 'Autoimmune & Inflammatory Conditions',
    description:
      'Identifying and addressing the upstream drivers — gut permeability, chronic infection, nutritional deficiency, and stress response — rather than managing symptoms alone.',
    keywords: 'Autoimmune, inflammation, gut permeability',
  },
]

export function Conditions() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="conditions-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="eyebrow text-accent mb-4"
          >
            Conditions we investigate
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="conditions-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-12 md:mb-16 max-w-2xl"
          >
            Common presentations we see<br className="hidden md:block" />
            in clinical practice.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {conditions.map((condition, i) => (
              <motion.div
                key={condition.title}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-7 md:p-8 border border-[#F7F4EF]/8 rounded-sm hover:border-accent/30 hover:bg-[#F7F4EF]/[0.03] transition-all duration-300"
              >
                <h3 className="font-heading text-xl font-normal text-[#F7F4EF] mb-3 group-hover:text-accent transition-colors duration-300">
                  {condition.title}
                </h3>
                <p className="text-sm text-[#F7F4EF]/50 leading-[1.8] mb-4">
                  {condition.description}
                </p>
                <p className="text-[0.6rem] text-[#F7F4EF]/25 uppercase tracking-[0.1em]">
                  {condition.keywords}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-10 text-sm text-[#F7F4EF]/40 max-w-xl"
          >
            This is not an exhaustive list. Dr Whitfield works with complex,
            chronic, and multi-system presentations across many conditions.
            If you&rsquo;re unsure whether integrative medicine is right for you,{' '}
            <Link href="/contact" className="text-accent hover:text-[#F7F4EF] transition-colors">
              book a consultation to discuss your case
            </Link>.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
