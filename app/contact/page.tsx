'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Clock, Video } from 'lucide-react'
import { ScrollDivider } from '@/components/ui/ScrollDivider'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

const lineReveal = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
}

const expectations = [
  '75-minute consultation — no rushing, no interruptions',
  'Full review of your history, pathology, and current symptoms',
  'You leave with a clear explanation and a plan',
]

export default function ContactPage() {
  return (
    <>
      {/* Hero — brief, no re-sell */}
      <section className="bg-primary pt-28 md:pt-36 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="eyebrow text-accent mb-4"
            >
              Book a consultation
            </motion.p>

            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-12 bg-accent/60 origin-left mb-6"
            />

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-display text-[#F7F4EF] leading-[1.1] tracking-[-0.02em] mb-5"
            >
              Start with a<br />
              conversation.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-lg text-[#F7F4EF]/60 leading-relaxed max-w-lg"
            >
              No referral required. Book your initial consultation
              online — in-clinic or via telehealth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <ScrollDivider />

      {/* What to expect — 30 seconds to read */}
      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            transition={{ staggerChildren: 0.1 }}
            className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-sm font-body font-medium text-primary whitespace-nowrap"
            >
              What to expect:
            </motion.p>
            <motion.ul
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row gap-3 md:gap-8"
            >
              {expectations.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted">
                  <span className="inline-block w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>

      <ScrollDivider />

      {/* Booking widget + details */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Booking widget placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8"
            >
              <div className="border border-sand/60 rounded-sm bg-white shadow-sm min-h-[500px] overflow-hidden">
                {/* Booking widget header */}
                <div className="bg-primary px-8 py-6">
                  <p className="font-heading text-xl text-[#F7F4EF] mb-1">Book a consultation</p>
                  <p className="text-xs text-[#F7F4EF]/50">Select an appointment type to get started</p>
                </div>

                <div className="p-8 md:p-10 space-y-6">
                  {/* Appointment type selector */}
                  <div>
                    <p className="text-xs font-body font-medium text-primary/60 uppercase tracking-[0.1em] mb-3">Appointment type</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-4 py-3.5 border-2 border-accent/40 bg-accent/5 rounded-sm">
                        <div>
                          <p className="text-sm font-body font-medium text-primary">Initial Consultation</p>
                          <p className="text-xs text-muted/60">75 min · In-clinic or Telehealth</p>
                        </div>
                        <span className="text-sm font-body font-medium text-accent">$380</span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3.5 border border-sand/60 rounded-sm hover:border-accent/30 transition-colors">
                        <div>
                          <p className="text-sm font-body font-medium text-primary/70">Follow-up Consultation</p>
                          <p className="text-xs text-muted/40">30 min · In-clinic or Telehealth</p>
                        </div>
                        <span className="text-sm font-body text-muted/50">$180</span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3.5 border border-sand/60 rounded-sm hover:border-accent/30 transition-colors">
                        <div>
                          <p className="text-sm font-body font-medium text-primary/70">Medical Acupuncture</p>
                          <p className="text-xs text-muted/40">45 min · In-clinic only</p>
                        </div>
                        <span className="text-sm font-body text-muted/50">$150</span>
                      </div>
                    </div>
                  </div>

                  {/* Calendar mock */}
                  <div>
                    <p className="text-xs font-body font-medium text-primary/60 uppercase tracking-[0.1em] mb-3">Select a date</p>
                    <div className="border border-sand/60 rounded-sm p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-body font-medium text-primary">April 2026</span>
                        <div className="flex gap-2">
                          <div className="w-7 h-7 border border-sand/60 rounded-sm flex items-center justify-center text-muted/40 text-xs">&larr;</div>
                          <div className="w-7 h-7 border border-sand/60 rounded-sm flex items-center justify-center text-muted/40 text-xs">&rarr;</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {['M','T','W','T','F','S','S'].map((d, i) => (
                          <span key={i} className="text-[0.6rem] text-muted/40 font-body font-medium py-1">{d}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center">
                        {[null,null,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30].map((day, i) => (
                          <div
                            key={i}
                            className={`w-full aspect-square flex items-center justify-center text-xs rounded-sm ${
                              day === 9
                                ? 'bg-accent text-white font-medium'
                                : day === null
                                ? ''
                                : day && [4,5,11,12,18,19,25,26].includes(day)
                                ? 'text-muted/20'
                                : 'text-muted/60 hover:bg-accent/10'
                            }`}
                          >
                            {day}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Time slots */}
                  <div>
                    <p className="text-xs font-body font-medium text-primary/60 uppercase tracking-[0.1em] mb-3">Available times — Thu 9 April</p>
                    <div className="grid grid-cols-3 gap-2">
                      {['9:00 AM', '10:30 AM', '2:00 PM'].map((time) => (
                        <button
                          key={time}
                          className={`py-2.5 text-xs font-body rounded-sm border transition-colors ${
                            time === '10:30 AM'
                              ? 'border-accent bg-accent/10 text-accent font-medium'
                              : 'border-sand/60 text-muted/60 hover:border-accent/30'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Confirm button */}
                  <button className="w-full py-4 bg-accent text-white text-[0.75rem] font-body font-medium uppercase tracking-[0.1em] rounded-sm hover:bg-[#9A7209] transition-colors">
                    Confirm booking
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Practice details */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              transition={{ staggerChildren: 0.1 }}
              className="lg:col-span-4"
            >
              <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-10">
                <p className="eyebrow mb-6">Practice details</p>
                <div className="space-y-5">
                  <div className="flex gap-3">
                    <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-body font-medium text-primary mb-0.5">In-clinic</p>
                      <p className="text-sm text-muted">Surry Hills, Sydney NSW</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Video size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-body font-medium text-primary mb-0.5">Telehealth</p>
                      <p className="text-sm text-muted">Available nationally across Australia</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-body font-medium text-primary mb-0.5">Response time</p>
                      <p className="text-sm text-muted">Booking confirmations within 24 hours</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
                <div className="h-px w-full bg-sand/60 mb-8" />
                <p className="eyebrow mb-4">Consultation fees</p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Initial consultation</span>
                    <span className="font-body font-medium text-primary">$380</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Telehealth initial</span>
                    <span className="font-body font-medium text-primary">$320</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Follow-up</span>
                    <span className="font-body font-medium text-primary">$180</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Medical acupuncture</span>
                    <span className="font-body font-medium text-primary">$150</span>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
                <div className="h-px w-full bg-sand/60 my-8" />
                <p className="eyebrow mb-4">Before your visit</p>
                <p className="text-sm text-muted leading-relaxed mb-3">
                  Download and complete the new patient intake form
                  before your first appointment.
                </p>
                <a
                  href="/resources"
                  className="inline-flex items-center gap-2 text-sm font-body font-medium text-accent hover:text-primary transition-colors"
                >
                  Download intake form
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </motion.div>

              {/* Clinic image */}
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="mt-8"
              >
                <div className="aspect-[4/3] rounded-sm overflow-hidden">
                  <Image
                    src="/images/clinic.jpg"
                    alt="The Integrative Meridian GP consultation room in Surry Hills, Sydney"
                    width={1200}
                    height={800}
                    className="object-cover w-full h-full"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
