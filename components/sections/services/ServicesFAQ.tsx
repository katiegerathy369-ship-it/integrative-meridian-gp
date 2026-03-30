'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'How is a functional medicine consultation different from a regular GP visit?',
    answer:
      'A standard GP visit is typically 10–15 minutes and relies on basic pathology. Dr Whitfield\'s initial consultation is 75 minutes and uses advanced functional testing — DUTCH hormones, GI-MAP, organic acids, genetic markers — to investigate the root cause of your symptoms rather than managing them with medication alone.',
  },
  {
    question: 'Are the functional tests covered by Medicare?',
    answer:
      'Some pathology is Medicare-rebatable, but most advanced functional tests (DUTCH, GI-MAP, Microba, HTMA) are not covered by Medicare and are paid out of pocket. The cost of each test is discussed with you before ordering so there are no surprises. Many patients find that identifying the root cause through targeted testing saves significant money compared to years of trial-and-error treatment.',
  },
  {
    question: 'Can I claim any of the consultation fees through my health fund?',
    answer:
      'Initial and follow-up consultations may be partially rebatable through Medicare if you have a valid referral from your GP. Medical acupuncture sessions may be claimable through private health insurance depending on your level of cover. We recommend checking with your fund directly.',
  },
  {
    question: 'What should I bring to my first appointment?',
    answer:
      'Bring any previous pathology results (even if they were "normal"), specialist reports, a current medication and supplement list, and any health diary or notes you\'ve been keeping. The more information Dr Whitfield has from the start, the more thorough the initial investigation can be.',
  },
]

export const servicesFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-sand/60">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-heading text-lg md:text-xl font-normal text-primary leading-snug group-hover:text-accent transition-colors">
          {question}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            'flex-shrink-0 mt-1.5 text-accent transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="text-sm text-muted leading-[1.8] pb-6 max-w-prose">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section-padding bg-[#F7F4EF]" aria-labelledby="services-faq-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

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
              className="eyebrow mb-4"
            >
              Common questions
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="services-faq-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em]"
            >
              Before your<br />
              first visit.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="border-t border-sand/60" />
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
              >
                <FAQItem
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
