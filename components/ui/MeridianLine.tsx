'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'

// ─── FLOWING GOLD MERIDIAN LINE ────────────────────────────────
// A subtle SVG line that flows down the page as the user scrolls,
// evoking the meridian channels central to Dr Whitfield's practice.
// Positioned absolutely on the left side of the content area.

export function MeridianLine() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 30,
    restDelta: 0.001,
  })

  const opacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 0.25, 0.25, 0])

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <motion.svg
        className="absolute left-[8%] md:left-[12%] lg:left-[15%] top-0 w-[2px] h-full"
        viewBox="0 0 2 1000"
        preserveAspectRatio="none"
        style={{ opacity }}
      >
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="1000"
          stroke="var(--color-accent)"
          strokeWidth="1"
          style={{ pathLength }}
        />
      </motion.svg>

      {/* Dot nodes along the meridian at key scroll points */}
      {[0.12, 0.28, 0.45, 0.62, 0.78].map((point, i) => (
        <MeridianNode key={i} scrollProgress={scrollYProgress} triggerPoint={point} />
      ))}
    </div>
  )
}

function MeridianNode({
  scrollProgress,
  triggerPoint,
}: {
  scrollProgress: ReturnType<typeof useScroll>['scrollYProgress']
  triggerPoint: number
}) {
  const opacity = useTransform(
    scrollProgress,
    [triggerPoint - 0.03, triggerPoint, triggerPoint + 0.03],
    [0, 0.4, 0.15]
  )
  const scale = useTransform(
    scrollProgress,
    [triggerPoint - 0.03, triggerPoint, triggerPoint + 0.05],
    [0, 1, 0.6]
  )

  return (
    <motion.div
      className="absolute left-[8%] md:left-[12%] lg:left-[15%] w-2 h-2 -ml-[3px] rounded-full bg-accent"
      style={{
        top: `${triggerPoint * 100}%`,
        opacity,
        scale,
      }}
    />
  )
}
