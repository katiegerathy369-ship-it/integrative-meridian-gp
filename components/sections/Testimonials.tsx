'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const testimonials = [
  {
    quote:
      'After three years of being told my results were normal, Dr Whitfield ran a completely different set of tests and found what everyone else had missed. Within four months I had my energy back, my brain fog had lifted, and I was sleeping properly for the first time in years.',
    name: 'M.T.',
    detail: '41, Sydney',
    condition: 'Chronic fatigue & brain fog',
  },
  {
    quote:
      'I came to Dr Whitfield as a last resort after seeing six different specialists. He was the only one who treated me as a whole person rather than a set of symptoms. The combination of functional testing and acupuncture was something I was sceptical about — now I recommend him to everyone I know.',
    name: 'R.K.',
    detail: '38, Sydney',
    condition: 'Complex multi-system presentation',
  },
  {
    quote:
      'I\u2019d been managing my autoimmune condition with medication for four years with limited results. Dr Whitfield\u2019s approach addressed the root drivers — gut health, stress response, nutritional deficiencies — and within six months my inflammatory markers had dropped significantly. My rheumatologist was genuinely surprised.',
    name: 'S.L.',
    detail: '47, Sydney',
    condition: 'Autoimmune condition',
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

export function Testimonials() {
  return (
    <section className="section-padding" aria-labelledby="testimonials-heading">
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
            Patient experiences
          </motion.p>

          <motion.div
            variants={lineReveal}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-px w-12 bg-accent/40 origin-left mb-8"
          />

          <motion.h2
            id="testimonials-heading"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-12 md:mb-16"
          >
            &ldquo;You&rsquo;re the first doctor who<br className="hidden md:block" />
            actually listened.&rdquo;
          </motion.h2>

          {/* Clinic image + testimonials grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-10">
            {/* Clinic room image — first column on desktop */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="hidden lg:block"
            >
              <div className="aspect-[3/4] rounded-sm overflow-hidden">
                <Image
                  src="/images/clinic.jpg"
                  alt="The Integrative Meridian GP consultation room in Surry Hills — warm, considered clinical space with meridian chart"
                  width={1200}
                  height={800}
                  className="object-cover w-full h-full"
                  sizes="25vw"
                />
              </div>
            </motion.div>

            {/* 3 testimonials */}
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.name}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative cursor-default"
              >
                {/* Gold quote mark */}
                <span
                  className="block font-heading text-5xl text-accent/30 leading-none mb-4"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <p className="text-sm text-muted leading-[1.8] mb-6">
                  {t.quote}
                </p>

                <footer>
                  <p className="text-xs font-body font-medium text-primary mb-0.5">
                    {t.name}, {t.detail}
                  </p>
                  <p className="text-xs text-accent/70">
                    {t.condition}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
