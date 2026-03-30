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

const disciplines = [
  {
    title: 'Western Medicine',
    subtitle: 'The diagnostic foundation',
    description:
      'MBBS and FRACGP-trained clinical rigour. Comprehensive physical examination, conventional pathology interpretation, pharmaceutical management where appropriate, and the diagnostic precision that only formal medical training provides. This is the non-negotiable foundation — everything else builds on it.',
    keywords: 'Evidence-based diagnosis, conventional pathology, clinical examination',
  },
  {
    title: 'Functional Medicine',
    subtitle: 'The investigative layer',
    description:
      'IFM-certified methodology that goes beyond standard blood panels. DUTCH hormones, GI-MAP gut analysis, organic acids, genetic markers, advanced cardiovascular panels — the testing frameworks that reveal root causes when conventional pathology says "normal." Systems biology applied to clinical practice.',
    keywords: 'Functional pathology, root cause analysis, systems biology',
  },
  {
    title: 'Meridian Medicine',
    subtitle: 'The regulatory perspective',
    description:
      'Medical acupuncture and meridian assessment add an entirely different lens to understand the body\'s regulatory systems. Trained through the American Academy of Medical Acupuncture, this is not traditional Chinese medicine — it\'s an evidence-informed approach to neuromodulation, pain management, and autonomic regulation integrated into a Western clinical framework.',
    keywords: 'Medical acupuncture, neuromodulation, autonomic regulation',
  },
]

export function Framework() {
  return (
    <section className="section-padding" aria-labelledby="framework-heading">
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
            The clinical framework
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="framework-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-6 max-w-2xl"
          >
            Three disciplines. One framework.<br className="hidden md:block" />
            Nothing falls through the gaps.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-muted leading-relaxed mb-14 md:mb-20 max-w-xl"
          >
            Most practitioners operate within a single system. Dr Whitfield
            draws on three — not as philosophy, but because patients get
            better when you use every tool available.
          </motion.p>

          <div className="space-y-0">
            {disciplines.map((d, i) => (
              <motion.div
                key={d.title}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 md:py-14 border-t border-sand/60 last:border-b"
              >
                <div className="lg:col-span-1">
                  <span className="font-heading text-3xl text-accent/25">
                    0{i + 1}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-heading text-2xl font-light text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                    {d.title}
                  </h3>
                  <p className="text-sm text-accent/70 font-body font-medium">
                    {d.subtitle}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-muted leading-[1.8] mb-4">
                    {d.description}
                  </p>
                  <p className="text-[0.6rem] text-muted/40 uppercase tracking-[0.1em]">
                    {d.keywords}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
