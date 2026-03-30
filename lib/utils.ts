import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// ─── CLASS MERGE UTILITY ──────────────────────────────────────
// Use this instead of template literals for Tailwind classes
// cn('base-class', condition && 'conditional-class', className)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ─── FORMAT PRICE ─────────────────────────────────────────────
export function formatPrice(price: number, currency = 'AUD') {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(price)
}

// ─── TRUNCATE TEXT ────────────────────────────────────────────
export function truncate(text: string, length: number) {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

// ─── SCHEMA MARKUP HELPER ─────────────────────────────────────
// See .agents/seo-rules.md for schema templates
export function generateLocalBusinessSchema({
  name,
  url,
  telephone,
  address,
  suburb,
  state,
  postcode,
  lat,
  lng,
  specialty,
}: {
  name: string
  url: string
  telephone?: string
  address?: string
  suburb: string
  state: string
  postcode: string
  lat?: number
  lng?: number
  specialty?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'MedicalBusiness'],
    name,
    url,
    ...(telephone && { telephone }),
    address: {
      '@type': 'PostalAddress',
      ...(address && { streetAddress: address }),
      addressLocality: suburb,
      addressRegion: state,
      postalCode: postcode,
      addressCountry: 'AU',
    },
    ...(lat && lng && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: lat,
        longitude: lng,
      },
    }),
    ...(specialty && { medicalSpecialty: specialty }),
  }
}

// ─── BLOG POST SCHEMA ─────────────────────────────────────────
export function generateBlogPostSchema({
  title,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  publisherName,
  url,
}: {
  title: string
  description: string
  image: string
  datePublished: string
  dateModified: string
  authorName: string
  publisherName: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image,
    datePublished,
    dateModified,
    author: { '@type': 'Person', name: authorName },
    publisher: { '@type': 'Organization', name: publisherName, url },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
}
