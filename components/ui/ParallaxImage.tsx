'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'

// ─── PARALLAX IMAGE ────────────────────────────────────────────
// Wraps next/image with a subtle scroll-driven parallax effect.
// The image translates vertically as the user scrolls past it.

interface ParallaxImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  priority?: boolean
  className?: string
  parallaxAmount?: number // pixels of movement, default 40
}

export function ParallaxImage({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  priority,
  className = '',
  parallaxAmount = 40,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [parallaxAmount, -parallaxAmount])

  return (
    <div ref={ref} className="overflow-hidden relative" style={{ willChange: 'transform' }}>
      <motion.div style={{ y }} className={fill ? 'absolute inset-0' : undefined}>
        <Image
          src={src}
          alt={alt}
          {...(fill ? { fill: true } : { width, height })}
          sizes={sizes}
          priority={priority}
          className={`${className} will-change-transform`}
        />
      </motion.div>
    </div>
  )
}
