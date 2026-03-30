'use client'

import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const guides = [
  {
    title: 'New Patient Intake Form',
    description:
      'Complete this form before your first appointment so Dr Whitfield can review your full medical history in advance. This allows more time for investigation during your consultation.',
    type: 'PDF Form',
    cta: 'Download form',
  },
  {
    title: 'Understanding Functional Pathology',
    description:
      'A plain-language guide to the advanced testing we use — what DUTCH, GI-MAP, and organic acids testing actually measure, why they matter, and what your results may reveal.',
    type: 'Guide',
    cta: 'Download guide',
  },
  {
    title: 'Preparing for Your First Consultation',
    description:
      'What to bring, what to expect, and how to make the most of your 75-minute initial consultation. Includes a symptom timeline template.',
    type: 'Checklist',
    cta: 'Download checklist',
  },
]

export function Guides() {
  return (
    <section className="section-padding" aria-labelledby="guides-heading">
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
            className="eyebrow mb-4"
          >
            Downloadable resources
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="guides-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-12 md:mb-16 max-w-2xl"
          >
            Guides and forms for<br className="hidden md:block" />
            new and existing patients.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.map((guide, i) => (
              <motion.div
                key={guide.title}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-8 md:p-10 bg-white border border-sand/80 rounded-sm shadow-sm hover:shadow-lg hover:border-accent/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center">
                    <FileText size={18} className="text-accent" />
                  </div>
                  <span className="text-[0.6rem] font-body font-medium uppercase tracking-[0.1em] text-muted/50">
                    {guide.type}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-normal text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {guide.title}
                </h3>

                <p className="text-sm text-muted leading-[1.8] mb-6">
                  {guide.description}
                </p>

                <button
                  className="inline-flex items-center gap-2 text-sm font-body font-medium text-accent hover:text-primary transition-colors"
                  aria-label={`${guide.cta} — ${guide.title}`}
                >
                  <Download size={14} />
                  {guide.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
