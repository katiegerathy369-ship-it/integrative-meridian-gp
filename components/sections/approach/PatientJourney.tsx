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

const stages = [
  {
    phase: 'Week 1',
    title: 'Initial consultation',
    detail: '75 minutes. Full history, pathology review, lifestyle and meridian assessment. You leave with a clear explanation and a testing plan.',
  },
  {
    phase: 'Week 2–3',
    title: 'Functional testing',
    detail: 'Targeted tests ordered based on your presentation. Results typically return within 2–3 weeks depending on the panels.',
  },
  {
    phase: 'Week 4',
    title: 'Results and protocol',
    detail: 'Follow-up consultation to review all results. You receive a written, personalised protocol — supplements, dietary strategy, lifestyle changes, and acupuncture scheduling if indicated.',
  },
  {
    phase: 'Month 2–3',
    title: 'Implementation and refinement',
    detail: 'Regular follow-ups to track progress, adjust the protocol, and address what changes as your body responds. Most patients notice meaningful shifts within 8–12 weeks.',
  },
  {
    phase: 'Ongoing',
    title: 'Maintenance and prevention',
    detail: 'Once the acute presentation is resolved, we shift to preventive care — periodic retesting, seasonal adjustments, and proactive monitoring to keep you well.',
  },
]

export function PatientJourney() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="journey-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left — heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
            className="lg:col-span-4"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="eyebrow text-accent mb-4"
            >
              The patient journey
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="journey-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-6"
            >
              From first consult<br />
              to feeling well.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-[#F7F4EF]/55 leading-relaxed"
            >
              Most patients begin to feel measurably better within
              8–12 weeks. Here&rsquo;s what the process looks like.
            </motion.p>
          </motion.div>

          {/* Right — timeline */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.08 }}
            className="lg:col-span-8"
          >
            {stages.map((stage, i) => (
              <motion.div
                key={stage.phase}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                className={`flex gap-6 md:gap-8 py-7 ${
                  i < stages.length - 1 ? 'border-b border-[#F7F4EF]/8' : ''
                }`}
              >
                <div className="flex-shrink-0 w-20">
                  <span className="text-[0.6rem] font-body font-medium uppercase tracking-[0.1em] text-accent">
                    {stage.phase}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-normal text-[#F7F4EF] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#F7F4EF]/50 leading-[1.8]">
                    {stage.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
