import Link from 'next/link'

const footerLinks = [
  { label: 'Home',      href: '/' },
  { label: 'About',     href: '/about' },
  { label: 'Services',  href: '/services' },
  { label: 'Approach',  href: '/approach' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Contact',   href: '/contact' },
]

const credentials = [
  'MBBS',
  'FRACGP',
  'IFM Certified',
  'ACNEM Member',
  'Medical Acupuncture (AAMA)',
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-[#F7F4EF]">
      {/* Gold divider */}
      <div className="h-px w-full bg-accent/40" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-14">

          {/* Brand column */}
          <div className="md:col-span-5">
            <p className="font-heading text-2xl font-light text-[#F7F4EF] mb-3">
              Dr. James Whitfield
            </p>
            <p className="text-sm text-[#F7F4EF]/50 mb-4">
              Integrative GP · Surry Hills, Sydney
            </p>
            <p className="text-xs text-[#F7F4EF]/40 leading-relaxed max-w-xs">
              {credentials.join(' · ')}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-body text-[0.625rem] font-medium uppercase tracking-[0.15em] text-accent mb-5">
              Navigation
            </p>
            <nav className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#F7F4EF]/60 hover:text-[#F7F4EF] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact + CTA */}
          <div className="md:col-span-4">
            <p className="font-body text-[0.625rem] font-medium uppercase tracking-[0.15em] text-accent mb-5">
              Get in touch
            </p>
            <p className="text-sm text-[#F7F4EF]/60 mb-2">
              Surry Hills, Sydney NSW
            </p>
            <p className="text-sm text-[#F7F4EF]/60 mb-6">
              Telehealth available nationally
            </p>
            <Link
              href="/contact"
              id="footer-cta"
              className="inline-flex items-center px-6 py-3 bg-accent text-white text-[0.6875rem] font-body font-medium uppercase tracking-[0.1em] rounded-sm hover:bg-[#9A7209] transition-colors"
            >
              Book an initial consultation
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#F7F4EF]/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-[#F7F4EF]/30">
          <p>&copy; {year} The Integrative Meridian GP. All rights reserved.</p>
          <p>
            Website by{' '}
            <a
              href="https://makeitmedia.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F4EF]/50 transition-colors"
            >
              Make It Media
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
