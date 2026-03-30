import type { Metadata } from 'next'

// ─── SITE CONFIG ──────────────────────────────────────────────
export const siteConfig = {
  name: 'The Integrative Meridian GP',
  practitioner: 'Dr James Whitfield',
  url: 'https://theintegrativemeridiangp.com.au',
  description:
    'Finally get answers, not just normal results. Dr James Whitfield combines Western medicine precision with functional and meridian-based approaches in Surry Hills, Sydney.',
  city: 'Sydney',
  suburb: 'Surry Hills',
  state: 'NSW',
  modality: 'Integrative GP',
  primaryKeyword: 'Integrative GP Sydney',
  twitterHandle: '@drjameswhitfield',
  ogImage: '/opengraph-image',
}

// ─── DEFAULT METADATA ─────────────��───────────────────────────
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.primaryKeyword} — ${siteConfig.name}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'integrative GP Sydney',
    'functional medicine doctor Sydney',
    'medical acupuncture Sydney',
    'integrative medicine Surry Hills',
    'functional pathology Sydney',
    'DUTCH test Sydney',
    'root cause medicine Sydney',
  ],
  authors: [{ name: siteConfig.practitioner }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: siteConfig.url,
    title: `${siteConfig.primaryKeyword} — ${siteConfig.name}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.primaryKeyword} — ${siteConfig.name}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// ─── PAGE METADATA HELPER ───��─────────────────────────────────
export function generateMetadata({
  title,
  description,
  path = '',
  noIndex = false,
}: {
  title: string
  description: string
  path?: string
  noIndex?: boolean
}): Metadata {
  const url = `${siteConfig.url}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description,
      url,
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  }
}
