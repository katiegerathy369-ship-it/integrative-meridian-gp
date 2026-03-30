import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── BRAND COLOURS ───────────────────────────────────────
      colors: {
        primary:    'var(--color-primary)',
        secondary:  'var(--color-secondary)',
        accent:     'var(--color-accent)',
        background: 'var(--color-background)',
        surface:    'var(--color-surface)',
        muted:      'var(--color-muted)',
        sand:       'var(--color-sand)',
        'text-primary':   'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        border:     'var(--color-border)',
      },
      // ─── TYPOGRAPHY ──────────────────────────────────────────
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h1':      ['clamp(2rem, 4vw, 3rem)',       { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2':      ['clamp(1.5rem, 3vw, 2.25rem)',  { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h3':      ['clamp(1.2rem, 2vw, 1.5rem)',   { lineHeight: '1.3' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body':    ['1rem',     { lineHeight: '1.75' }],
        'small':   ['0.875rem', { lineHeight: '1.6' }],
        'xs':      ['0.75rem',  { lineHeight: '1.5' }],
        'eyebrow': ['0.625rem', { lineHeight: '1.5', letterSpacing: '0.15em' }],
      },
      // ─── SPACING ─────────────────────────────────────────────
      spacing: {
        'section-sm': '4rem',
        'section':    '6rem',
        'section-lg': '8rem',
      },
      // ─── BORDER RADIUS ───────────────────────────────────────
      borderRadius: {
        'brand':    'var(--radius-brand)',
        'brand-lg': 'var(--radius-brand-lg)',
      },
      // ─── ANIMATION ───────────────────────────────────────────
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      transitionDuration: {
        'brand': '400ms',
      },
      // ─── MAX WIDTH ───────────────────────────────────────────
      maxWidth: {
        'prose-brand': '65ch',
        'container': '1200px',
      },
    },
  },
  plugins: [],
}

export default config
