'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What is integrative medicine, and how is it different from a regular GP?',
    answer:
      'Integrative medicine combines the diagnostic rigour of conventional Western medicine with evidence-informed functional and lifestyle approaches. Where a standard GP may run basic bloods and prescribe based on symptoms, an integrative GP investigates the root cause using advanced functional pathology — then builds a personalised protocol that may include targeted supplementation, dietary strategy, acupuncture, and lifestyle recalibration alongside conventional treatment where appropriate.',
  },
  {
    question: 'Do I need a referral to see Dr Whitfield?',
    answer:
      'No referral is required. You can book an initial consultation directly. If you have existing pathology results or specialist reports, please bring them to your first appointment — they help Dr Whitfield build a complete picture from the start.',
  },
  {
    question: 'What happens in the first consultation?',
    answer:
      'Your initial consultation is 75 minutes. Dr Whitfield will take a thorough medical history, review all previous pathology and specialist reports, assess your lifestyle and environment, and conduct a meridian system evaluation. You will leave with a clear explanation of what he suspects is driving your presentation, the investigations needed to confirm it, and a preliminary treatment direction. You will not walk out without a plan.',
  },
  {
    question: 'Are telehealth consultations available?',
    answer:
      'Yes. Dr Whitfield offers telehealth consultations nationally across Australia. Initial telehealth consultations are available for patients who cannot attend the Surry Hills clinic in person. All functional pathology can be ordered remotely, and follow-up care can be managed entirely via telehealth.',
  },
]

// Schema markup for FAQPage
export const faqSchema = {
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

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section-padding bg-[#F7F4EF]" aria-labelledby="faq-heading">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left column — heading */}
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
              id="faq-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em]"
            >
              What new patients<br />
              ask most.
            </motion.h2>
          </motion.div>

          {/* Right column — accordion */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.08 }}
            className="lg:col-span-8"
          >
            {/* Top border */}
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
