import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt =
  'The Integrative Meridian GP — Dr James Whitfield, Integrative GP in Surry Hills, Sydney'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          width: '100%',
          height: '100%',
          backgroundColor: '#1B2B4B',
          padding: '80px',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 60,
            height: 2,
            backgroundColor: '#B8860B',
            marginBottom: 32,
          }}
        />
        <div
          style={{
            display: 'flex',
            fontSize: 20,
            color: '#B8860B',
            letterSpacing: '0.15em',
            textTransform: 'uppercase' as const,
            marginBottom: 24,
          }}
        >
          Integrative GP — Surry Hills, Sydney
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            color: '#F7F4EF',
            lineHeight: 1.15,
            maxWidth: 900,
            marginBottom: 32,
          }}
        >
          Dr James Whitfield
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            color: '#F7F4EF',
            opacity: 0.6,
            lineHeight: 1.6,
            maxWidth: 700,
            marginBottom: 48,
          }}
        >
          Western medicine precision. Functional pathology. Meridian-based
          approaches. Finally get answers, not just normal results.
        </div>
        <div
          style={{
            display: 'flex',
            width: 120,
            height: 1,
            backgroundColor: '#B8860B',
            opacity: 0.4,
          }}
        />
      </div>
    ),
    { ...size },
  )
}
