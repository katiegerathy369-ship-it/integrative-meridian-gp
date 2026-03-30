'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const steps = [
  {
    number: '01',
    title: 'Book your initial consultation',
    description:
      'No referral required. Book online or by phone. Available in-clinic at Surry Hills or via telehealth nationally.',
  },
  {
    number: '02',
    title: 'Thorough clinical investigation',
    description:
      '75 minutes with Dr Whitfield. Full medical history, previous pathology review, lifestyle assessment, and meridian evaluation. You leave with a clear explanation and a plan.',
  },
  {
    number: '03',
    title: 'Advanced functional testing',
    description:
      'Targeted pathology ordered based on your presentation — DUTCH hormones, GI-MAP, organic acids, genetic markers, advanced cardiovascular panels. Not guesswork. Evidence.',
  },
  {
    number: '04',
    title: 'Personalised protocol',
    description:
      'Results reviewed in a follow-up consultation. A written protocol combining targeted supplementation, dietary strategy, medical acupuncture, and lifestyle recalibration — coordinated by one practitioner.',
  },
]

export function Process() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="process-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left — heading + image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
            className="lg:col-span-5"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="eyebrow text-accent mb-4"
            >
              Your consultation
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="process-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-10"
            >
              What to expect from<br className="hidden md:block" />
              the first visit.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="aspect-[4/3] rounded-sm overflow-hidden hidden lg:block"
            >
              <Image
                src="/images/pathology.jpg"
                alt="Functional pathology report — comprehensive testing that reveals what standard blood panels miss"
                width={800}
                height={1200}
                className="object-cover w-full h-full"
                sizes="40vw"
              />
            </motion.div>
          </motion.div>

          {/* Right — steps */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className={`flex gap-6 py-8 ${
                  i < steps.length - 1 ? 'border-b border-[#F7F4EF]/10' : ''
                }`}
              >
                <span className="font-heading text-3xl text-accent/30 flex-shrink-0 w-12">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-normal text-[#F7F4EF] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#F7F4EF]/55 leading-[1.8]">
                    {step.description}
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
