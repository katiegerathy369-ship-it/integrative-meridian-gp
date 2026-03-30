'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const services = [
  {
    title: 'Comprehensive Health Review',
    description:
      'A 75-minute deep investigation — full medical history, functional pathology review, and meridian assessment. You will not leave without a plan.',
  },
  {
    title: 'Hormonal & Metabolic Health',
    description:
      'DUTCH Complete hormone testing, advanced thyroid panels, and targeted protocols for fatigue, weight resistance, and hormonal disruption.',
  },
  {
    title: 'Gut & Digestive Health',
    description:
      'GI-MAP, Microba Insight, and organic acids testing to identify the root drivers of IBS, SIBO, dysbiosis, and gut-brain dysfunction.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

export function ServicesPreview() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="services-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Left — heading + service cards */}
            <div className="lg:col-span-7">
              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="eyebrow text-accent mb-4"
              >
                What we investigate
              </motion.p>

              <motion.div
                variants={lineReveal}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-px w-12 bg-accent/40 origin-left mb-8"
              />

              <motion.h2
                id="services-heading"
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-12"
              >
                Integrative care for complex{' '}
                presentations.
              </motion.h2>

              <div className="space-y-8 mb-10">
                {services.map((service, i) => (
                  <motion.div
                    key={service.title}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ x: 6 }}
                    className="border-l-2 border-accent/60 pl-6 md:pl-8 py-1 cursor-default transition-colors hover:border-accent"
                  >
                    <h3 className="font-heading text-xl font-normal text-[#F7F4EF] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#F7F4EF]/60 leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
                <Link
                  href="/services"
                  id="services-cta"
                  className="inline-flex items-center gap-2 text-accent text-sm font-body font-medium hover:text-[#F7F4EF] transition-colors"
                >
                  View all services
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </motion.div>
            </div>

            {/* Right — acupuncture detail image */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 hidden lg:flex items-center"
            >
              <div className="aspect-[3/4] w-full rounded-sm overflow-hidden relative">
                <Image
                  src="/images/acupuncture.jpg"
                  alt="Medical acupuncture needle insertion — precision meridian-based treatment by Dr James Whitfield in Sydney"
                  width={800}
                  height={1200}
                  className="object-cover w-full h-full"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                {/* Subtle gold overlay to tie into brand */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
