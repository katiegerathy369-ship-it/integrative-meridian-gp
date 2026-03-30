/** @type {import('next').NextConfig} */
const nextConfig = {
  // ─── IMAGE OPTIMISATION ────────────────────────────────────
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Add external image domains here if needed
      // { protocol: 'https', hostname: 'images.example.com' },
    ],
    // Prevent layout shift — always set width/height on next/image
    deviceSizes: [390, 640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // ─── PERFORMANCE ───────────────────────────────────────────
  compress: true,
  poweredByHeader: false,

  // ─── REDIRECTS ─────────────────────────────────────────────
  async redirects() {
    return [
      // Add any URL redirects here (e.g. from old site)
      // { source: '/old-page', destination: '/new-page', permanent: true },
    ]
  },

  // ─── HEADERS ───────────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
