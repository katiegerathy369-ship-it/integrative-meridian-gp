'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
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

const posts = [
  {
    title: 'Why Your Thyroid Panel Might Be Missing the Full Picture',
    summary:
      'Most GPs test TSH alone. Here\'s why Free T3, Free T4, Reverse T3, and TPO antibodies matter — and what a comprehensive thyroid panel actually reveals about your metabolism, energy, and mood.',
    category: 'Thyroid Health',
    date: 'March 2026',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=500&fit=crop',
    alt: 'Laboratory test tubes with blood samples for comprehensive thyroid panel testing',
    slug: '#',
    featured: true,
  },
  {
    title: 'Fatigue After COVID: When "Normal" Blood Tests Don\'t Tell the Whole Story',
    summary:
      'Post-viral fatigue affects thousands of Australians. Functional pathology — including cortisol mapping, organic acids, and gut analysis — can reveal the drivers that standard panels miss.',
    category: 'Post-Viral Health',
    date: 'February 2026',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&h=500&fit=crop',
    alt: 'Person experiencing fatigue sitting at desk — post-viral syndrome and chronic fatigue investigation',
    slug: '#',
    featured: false,
  },
  {
    title: 'The Gut-Brain Connection: What Your Microbiome Is Telling Your Nervous System',
    summary:
      'Emerging research confirms what integrative practitioners have observed clinically — gut dysbiosis directly influences anxiety, mood, and cognitive function. Here\'s what GI-MAP and Microba testing can show.',
    category: 'Gut Health',
    date: 'January 2026',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=500&fit=crop',
    alt: 'Microscopic view of gut microbiome bacteria — the gut-brain connection in integrative medicine',
    slug: '#',
    featured: false,
  },
]

const categories = ['All', 'Thyroid Health', 'Gut Health', 'Post-Viral Health', 'Hormonal Health', 'Mental Health']

export default function BlogPage() {
  const featured = posts[0]
  const recent = posts.slice(1)

  return (
    <>
      {/* Hero */}
      <section className="bg-primary pt-28 md:pt-36 pb-16 md:pb-24">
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
              Clinical insights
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
              Evidence-informed<br />
              health writing.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-lg text-[#F7F4EF]/60 leading-relaxed"
            >
              Clinical insights, condition deep-dives, and the science
              behind integrative medicine — written by Dr Whitfield
              for patients who want to understand their health.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <ScrollDivider />

      {/* Categories */}
      <section className="py-8 border-b border-sand/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`text-sm font-body whitespace-nowrap transition-colors ${
                  cat === 'All'
                    ? 'text-accent font-medium'
                    : 'text-muted/60 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured post */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
          >
            <Link href={featured.slug} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="aspect-[16/10] rounded-sm overflow-hidden relative"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.alt}
                  className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </motion.div>

              <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[0.6rem] font-body font-medium uppercase tracking-[0.1em] text-accent">
                    {featured.category}
                  </span>
                  <span className="text-[0.6rem] text-muted/40">·</span>
                  <span className="text-[0.6rem] text-muted/40">{featured.date}</span>
                </div>
                <h2 className="font-heading text-h2 text-primary leading-[1.15] tracking-[-0.02em] mb-4 group-hover:text-accent transition-colors duration-300">
                  {featured.title}
                </h2>
                <p className="text-muted leading-[1.75] mb-6">
                  {featured.summary}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-body font-medium text-accent group-hover:text-primary transition-colors">
                  Read article
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      <ScrollDivider />

      {/* Recent posts */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
          >
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="font-heading text-h3 text-primary mb-10"
            >
              Recent articles
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recent.map((post, i) => (
                <motion.div
                  key={post.title}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Link href={post.slug} className="group block">
                    <div className="aspect-[16/10] rounded-sm overflow-hidden mb-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image}
                        alt={post.alt}
                        className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[0.6rem] font-body font-medium uppercase tracking-[0.1em] text-accent">
                        {post.category}
                      </span>
                      <span className="text-[0.6rem] text-muted/40">·</span>
                      <span className="text-[0.6rem] text-muted/40">{post.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-normal text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted leading-[1.75]">
                      {post.summary}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Email signup CTA */}
      <section className="bg-primary section-padding">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.12 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              variants={lineReveal}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-px w-16 bg-accent/40 origin-center mx-auto mb-10"
            />

            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading text-h2 text-[#F7F4EF] leading-[1.15] tracking-[-0.02em] mb-5"
            >
              Clinical insights, delivered.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-base text-[#F7F4EF]/60 leading-relaxed mb-8 mx-auto max-w-lg"
            >
              Evidence-informed articles on functional medicine, hormonal health,
              and root cause investigation — direct to your inbox. No spam. Unsubscribe anytime.
            </motion.p>

            <motion.form
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3.5 bg-[#F7F4EF]/10 border border-[#F7F4EF]/15 rounded-sm text-sm text-[#F7F4EF] placeholder:text-[#F7F4EF]/30 focus:outline-none focus:border-accent/50"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-accent text-white text-[0.75rem] font-body font-medium uppercase tracking-[0.1em] rounded-sm hover:bg-[#9A7209] transition-colors"
              >
                Subscribe
              </button>
            </motion.form>
          </motion.div>
        </div>
      </section>
    </>
  )
}
