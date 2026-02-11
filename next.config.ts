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
