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

const tools = [
  { name: 'DUTCH Complete', category: 'Hormones', detail: 'Comprehensive dried urine hormone panel — cortisol rhythm, sex hormones, metabolites, and adrenal markers' },
  { name: 'GI-MAP', category: 'Gut', detail: 'DNA-based stool analysis for pathogens, parasites, H. pylori, dysbiosis, and digestive function markers' },
  { name: 'Microba Insight', category: 'Gut', detail: 'Metagenomic gut microbiome testing — species-level mapping of your microbiome composition' },
  { name: 'Organic Acids (OAT)', category: 'Metabolic', detail: 'Urine metabolites revealing mitochondrial function, neurotransmitter levels, and nutritional status' },
  { name: 'Advanced Thyroid Panel', category: 'Hormones', detail: 'TSH, Free T3, Free T4, Reverse T3, TPO antibodies — not just TSH alone' },
  { name: 'HTMA', category: 'Minerals', detail: 'Hair tissue mineral analysis for heavy metal burden and mineral status over 3 months' },
  { name: 'Genetic Testing', category: 'Genomics', detail: 'MTHFR, COMT, and relevant SNPs affecting methylation, detoxification, and neurotransmitter metabolism' },
  { name: 'Cardiovascular Markers', category: 'Cardio', detail: 'ApoB, Lp(a), hs-CRP, advanced lipid panel — the markers that actually predict cardiovascular risk' },
  { name: 'CGM', category: 'Metabolic', detail: 'Continuous glucose monitoring for real-time metabolic insight in insulin resistance and metabolic patients' },
]

export function TestingTools() {
  return (
    <section className="bg-primary section-padding" aria-labelledby="testing-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left — heading + pathology image */}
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
              The toolkit
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="testing-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-6"
            >
              Testing that reveals<br />
              what standard panels miss.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-[#F7F4EF]/55 leading-relaxed mb-10"
            >
              Every test is ordered for a reason — targeted to your
              presentation, not a generic panel. Costs are discussed
              before any tests are ordered.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="aspect-[3/4] rounded-sm overflow-hidden hidden lg:block"
            >
              <Image
                src="/images/pathology.jpg"
                alt="Functional pathology report — detailed testing that goes beyond standard blood panels"
                width={800}
                height={1200}
                className="object-cover w-full h-full"
                sizes="30vw"
              />
            </motion.div>
          </motion.div>

          {/* Right — testing tools grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.06 }}
            className="lg:col-span-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tools.map((tool) => (
                <motion.div
                  key={tool.name}
                  variants={fadeUp}
                  transition={{ duration: 0.4 }}
                  className="group p-6 border border-[#F7F4EF]/8 rounded-sm hover:border-accent/30 hover:bg-[#F7F4EF]/[0.03] transition-all duration-300"
                >
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-heading text-lg font-normal text-[#F7F4EF] group-hover:text-accent transition-colors duration-300">
                      {tool.name}
                    </h3>
                    <span className="text-[0.6rem] text-accent/50 uppercase tracking-[0.1em] font-body font-medium">
                      {tool.category}
                    </span>
                  </div>
                  <p className="text-sm text-[#F7F4EF]/45 leading-relaxed">
                    {tool.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
