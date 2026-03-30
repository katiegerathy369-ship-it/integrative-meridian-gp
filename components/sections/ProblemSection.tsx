'use client'

import { motion } from 'framer-motion'
import { ParallaxImage } from '@/components/ui/ParallaxImage'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

export function ProblemSection() {
  return (
    <section className="section-padding" aria-labelledby="problem-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Pathology report image — parallax (left on desktop) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 hidden lg:block lg:order-1"
          >
            <div className="aspect-[2/3] rounded-sm overflow-hidden relative">
              <ParallaxImage
                src="/images/pathology.jpg"
                alt="Comprehensive functional pathology report — the detailed testing that reveals what standard blood panels miss"
                width={800}
                height={1200}
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 40vw"
                parallaxAmount={30}
              />
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
            className="lg:col-span-7 lg:order-2"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="eyebrow mb-4"
            >
              Sound familiar?
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="problem-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h1 text-primary leading-[1.1] tracking-[-0.02em] mb-8"
            >
              Your blood tests are normal.<br />
              You still don&rsquo;t feel well.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="space-y-5 text-muted leading-[1.75]"
            >
              <p>
                You&rsquo;ve been to multiple GPs. You&rsquo;ve seen specialists.
                Every blood test comes back &ldquo;within normal limits&rdquo; — but
                you know your body, and something is clearly off.
              </p>
              <p>
                The fatigue is constant. Brain fog is affecting your work.
                You&rsquo;ve gained weight you can&rsquo;t explain, your digestion
                is unpredictable, and you&rsquo;re starting to wonder if this is
                just what getting older feels like.
              </p>
              <p>
                You&rsquo;re doing everything right — eating well, exercising,
                sleeping eight hours — and nothing is changing. You don&rsquo;t
                want another prescription that manages symptoms. You want someone
                who will actually investigate.
              </p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="mt-8 text-sm text-accent font-body font-medium"
            >
              &ldquo;I just want to feel like myself again.&rdquo;
            </motion.p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
