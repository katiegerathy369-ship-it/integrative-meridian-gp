'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'Do I need a referral to see Dr Whitfield?',
    answer:
      'No referral is required. You can book an initial consultation directly. If you do have a GP referral, it may entitle you to a partial Medicare rebate on the consultation fee.',
  },
  {
    question: 'Can I see Dr Whitfield via telehealth if I don\'t live in Sydney?',
    answer:
      'Yes. Telehealth initial consultations are available nationally across Australia. All functional pathology can be ordered remotely, and follow-up care can be managed entirely via video consultation. Many patients outside Sydney work with Dr Whitfield this way.',
  },
  {
    question: 'How long before I start to feel better?',
    answer:
      'Most patients begin to notice meaningful improvements within 8–12 weeks of starting their protocol. Some changes — particularly in energy, sleep, and digestion — can occur earlier. Complex presentations may take longer, and Dr Whitfield will set realistic expectations during your initial consultation.',
  },
  {
    question: 'Will Dr Whitfield work alongside my existing GP or specialist?',
    answer:
      'Absolutely. Dr Whitfield regularly collaborates with patients\' existing healthcare teams. He can provide reports and communicate with your GP or specialist to ensure coordinated care. Integrative medicine works best as part of a cohesive clinical picture, not in isolation.',
  },
  {
    question: 'Is integrative medicine evidence-based?',
    answer:
      'Dr Whitfield\'s approach is evidence-informed throughout. Every test ordered, supplement recommended, and treatment strategy employed is grounded in published clinical research. The functional pathology panels used (DUTCH, GI-MAP, etc.) are validated, NATA-accredited laboratory tests. Medical acupuncture is supported by a substantial body of research for pain management, stress response, and autonomic regulation.',
  },
  {
    question: 'What if my current tests have come back "normal"?',
    answer:
      'This is one of the most common reasons patients seek integrative care. Standard blood panels test a limited number of markers using broad reference ranges. Functional pathology tests more markers with narrower, clinically optimal ranges — and often reveals patterns that standard tests miss entirely. "Normal" results don\'t always mean optimal function.',
  },
]

export const newPatientFaqSchema = {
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

export function NewPatientFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section-padding" aria-labelledby="new-patient-faq-heading">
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
              For new patients
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/40 origin-left mb-8"
            />

            <motion.h2
              id="new-patient-faq-heading"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em]"
            >
              Questions before<br />
              your first visit.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.06 }}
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
