'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home',      href: '/' },
  { label: 'About',     href: '/about' },
  { label: 'Services',  href: '/services' },
  { label: 'Approach',  href: '/approach' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Contact',   href: '/contact' },
]

const CTA = {
  label: 'Book a consultation',
  href: '/contact',
}

export function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setIsOpen(false) }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 bg-primary transition-all duration-300',
        isScrolled && 'shadow-lg shadow-black/10'
      )}
    >
      <nav className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-xl md:text-2xl font-light tracking-wide text-[#F7F4EF] hover:text-accent transition-colors"
          aria-label="Dr. James Whitfield — home"
        >
          Dr. James Whitfield
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-[0.8125rem] font-body font-normal transition-colors',
                pathname === link.href
                  ? 'text-accent'
                  : 'text-[#F7F4EF]/70 hover:text-[#F7F4EF]'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA button — gold, always visible on desktop */}
        <div className="hidden lg:block">
          <Link
            href={CTA.href}
            id="nav-cta"
            className="inline-flex items-center px-5 py-2.5 bg-accent text-white text-[0.6875rem] font-body font-medium uppercase tracking-[0.1em] rounded-sm hover:bg-[#9A7209] transition-colors"
          >
            {CTA.label}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 -mr-2 text-[#F7F4EF]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden bg-primary border-t border-[#F7F4EF]/10 overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-base font-body py-1',
                    pathname === link.href
                      ? 'text-accent'
                      : 'text-[#F7F4EF]/80'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={CTA.href}
                id="nav-mobile-cta"
                className="mt-3 w-full text-center px-5 py-3.5 bg-accent text-white text-[0.75rem] font-body font-medium uppercase tracking-[0.1em] rounded-sm"
              >
                {CTA.label}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
