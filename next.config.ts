import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  experimental: {
    reactCompiler: false,
  },
  // Ensure CSS processing works correctly with TailwindCSS v4
  webpack: config => {
    config.resolve.alias = {
      ...config.resolve.alias,
    }
    return config
  },
  // OWASP-recommended security headers
  // Reference: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent clickjacking attacks
          { key: 'X-Frame-Options', value: 'DENY' },
          // Prevent MIME type sniffing
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Disable XSS auditor (use CSP instead per OWASP recommendation)
          { key: 'X-XSS-Protection', value: '0' },
          // Control referrer information
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Enforce HTTPS (2 years, include subdomains, preload)
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          // Restrict browser features
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
  // Disable Next.js caching when using Payload Cloud
  // Remove these if hosting outside Payload Cloud
  ...(process.env.PAYLOAD_CLOUD === 'true' && {
    onDemandRevalidation: {
      maxDuration: 60,
    },
  }),
}

// Apply Payload wrapper if DATABASE_URI is available
// This allows the app to build and run with Payload CMS
const shouldUsePayload = 
  process.env.DATABASE_URI && 
  !process.env.SKIP_PAYLOAD_BUILD

export default shouldUsePayload ? withPayload(nextConfig) : nextConfig
