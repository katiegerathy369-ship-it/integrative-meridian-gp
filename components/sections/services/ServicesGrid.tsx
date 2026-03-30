'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const services = [
  {
    title: 'Comprehensive Health Review',
    description:
      'A 75-minute deep investigation — full medical history, lifestyle assessment, review of all previous pathology, and meridian system evaluation. You will not walk out without a plan.',
    keywords: 'Initial consultation, functional assessment, meridian evaluation',
  },
  {
    title: 'Hormonal & Metabolic Health',
    description:
      'DUTCH Complete hormone panel, advanced thyroid testing (TSH, Free T3, Free T4, Reverse T3, TPO antibodies), and targeted protocols for fatigue, weight resistance, and hormonal disruption.',
    keywords: 'DUTCH testing, thyroid panel, cortisol, DHEA, metabolic health',
  },
  {
    title: 'Gut & Digestive Health',
    description:
      'GI-MAP stool analysis, Microba Insight gut microbiome testing, and organic acids testing to identify the root drivers of IBS, SIBO, dysbiosis, and gut-brain dysfunction.',
    keywords: 'GI-MAP, Microba, organic acids, SIBO, microbiome',
  },
  {
    title: 'Cardiovascular & Metabolic',
    description:
      'Advanced cardiovascular markers — ApoB, Lp(a), hs-CRP — combined with continuous glucose monitoring and metabolic assessment for patients with complex cardiovascular or insulin resistance presentations.',
    keywords: 'ApoB, Lp(a), CGM, insulin resistance, cardiovascular risk',
  },
  {
    title: 'Mental Health & Nervous System',
    description:
      'Investigating the biochemical drivers of anxiety, depression, insomnia, and burnout through functional pathology — neurotransmitter precursors, cortisol patterns, nutrient status, and gut-brain axis assessment.',
    keywords: 'Anxiety, depression, insomnia, burnout, nervous system',
  },
  {
    title: 'Functional Testing & Pathology',
    description:
      'Comprehensive testing that goes beyond standard blood panels — DUTCH hormones, GI-MAP, hair tissue mineral analysis (HTMA), genetic testing (MTHFR, COMT), and organic acids to reveal what standard pathology misses.',
    keywords: 'Functional pathology, HTMA, MTHFR, genetic testing',
  },
]

export function ServicesGrid() {
  return (
    <section className="section-padding" aria-labelledby="services-grid-heading">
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
            What we investigate
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="services-grid-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-12 md:mb-16 max-w-2xl"
          >
            Six areas of clinical focus.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-8 md:p-10 bg-white border border-sand/80 rounded-sm shadow-sm hover:shadow-lg hover:border-accent/50 hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <div className="w-8 h-px bg-accent mb-6 group-hover:w-16 transition-all duration-500" />
                <h3 className="font-heading text-xl font-normal text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-[1.8] mb-5">
                  {service.description}
                </p>
                <p className="text-[0.6rem] text-muted/40 uppercase tracking-[0.1em] border-t border-sand/50 pt-4">
                  {service.keywords}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
