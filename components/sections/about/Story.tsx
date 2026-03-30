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

export function Story() {
  return (
    <section className="section-padding" aria-labelledby="story-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Image column — sticky */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/about.jpg"
                alt="Dr James Whitfield at his consultation desk — reviewing patient pathology at his Surry Hills integrative medicine practice"
                width={1066}
                height={1600}
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {/* Clinic room image — below portrait */}
            <div className="aspect-[3/2] rounded-sm overflow-hidden hidden lg:block">
              <Image
                src="/images/clinic.jpg"
                alt="The Integrative Meridian GP consultation room — warm clinical space with meridian chart, Surry Hills Sydney"
                width={1200}
                height={800}
                className="object-cover w-full h-full"
                sizes="40vw"
              />
            </div>
          </motion.div>

          {/* Story text — broken up with pull quote */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
            className="lg:col-span-7"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="eyebrow mb-4"
            >
              The story
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="story-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-8"
            >
              Why integrative medicine.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="space-y-6 text-muted leading-[1.75]"
            >
              <p>
                I trained in conventional medicine. I qualified as a GP.
                I practised exactly the way I was taught — and I was good
                at it. But after several years in general practice, a pattern
                became impossible to ignore.
              </p>
              <p>
                Patients kept coming back. Not because they weren&rsquo;t
                being treated — but because they weren&rsquo;t being
                investigated. Standard blood panels were returning
                &ldquo;normal&rdquo; results for people who were clearly
                unwell. The system I&rsquo;d been trained in was excellent
                at acute care and crisis management. It was far less
                equipped to explain why a 38-year-old executive was
                exhausted despite sleeping eight hours, or why a
                42-year-old mother&rsquo;s thyroid medication wasn&rsquo;t
                resolving her symptoms.
              </p>
            </motion.div>

            {/* Pull quote — visual break */}
            <motion.blockquote
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="my-10 pl-6 border-l-2 border-accent/50"
            >
              <p className="font-heading text-xl md:text-2xl font-light italic text-primary leading-[1.4] tracking-[-0.01em]">
                Standard bloods were coming back &ldquo;normal&rdquo;
                for people who were clearly unwell. The system was
                excellent at crisis management — far less equipped
                to explain the rest.
              </p>
            </motion.blockquote>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="space-y-6 text-muted leading-[1.75]"
            >
              <p>
                I started looking for answers in the places my training
                hadn&rsquo;t covered. Functional medicine gave me the
                testing frameworks — comprehensive hormone panels, advanced
                gut microbiome analysis, organic acids testing — that
                revealed what standard pathology missed. Medical acupuncture
                and meridian assessment gave me an entirely different lens
                through which to understand the body&rsquo;s regulatory
                systems.
              </p>
              <p>
                The integration of these disciplines wasn&rsquo;t a
                philosophical decision. It was a clinical one. Patients
                who had been cycling through the conventional system for
                years were getting better — measurably, reproducibly —
                when I combined rigorous Western diagnostics with
                functional and meridian-based approaches.
              </p>
              <p>
                That is now how I practise. Every patient receives the
                full diagnostic toolkit — not just the tools that one
                system considers sufficient. I investigate until I find
                the root cause. Then I build a protocol that addresses
                it from multiple angles simultaneously.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
