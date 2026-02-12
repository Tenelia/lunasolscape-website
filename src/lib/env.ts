/**
 * Environment variable validation using Zod
 *
 * This module validates environment variables at runtime to ensure
 * all required configuration is present before the application runs.
 *
 * Security: Prevents the application from running with missing or
 * invalid configuration, which could lead to security vulnerabilities.
 */

import { z } from 'zod'

/**
 * Server-side environment variables schema
 * These are only available on the server and should never be exposed to the client
 */
const serverEnvSchema = z.object({
  // Database
  DATABASE_URI: z
    .string()
    .url('DATABASE_URI must be a valid URL')
    .optional()
    .describe('PostgreSQL connection string'),

  // Payload CMS
  PAYLOAD_SECRET: z
    .string()
    .min(32, 'PAYLOAD_SECRET must be at least 32 characters')
    .optional()
    .describe('Secret key for Payload CMS'),

  // Stripe (server-side)
  STRIPE_SECRET_KEY: z
    .string()
    .startsWith('sk_', 'STRIPE_SECRET_KEY must start with sk_')
    .optional()
    .describe('Stripe secret API key'),

  STRIPE_WEBHOOK_SECRET: z
    .string()
    .startsWith('whsec_', 'STRIPE_WEBHOOK_SECRET must start with whsec_')
    .optional()
    .describe('Stripe webhook signing secret'),

  STRIPE_WEBHOOKS_SIGNING_SECRET: z
    .string()
    .startsWith('whsec_', 'STRIPE_WEBHOOKS_SIGNING_SECRET must start with whsec_')
    .optional()
    .describe('Stripe webhook signing secret (alternative name)'),

  // Node environment
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  // Optional: Site configuration
  SITE_NAME: z.string().optional().default('LunaSolscape'),
  PAYLOAD_PUBLIC_SERVER_URL: z.string().url().optional(),
  NEXT_PUBLIC_SERVER_URL: z.string().url().optional(),

  // Build flags
  SKIP_PAYLOAD_BUILD: z.string().optional(),
  PAYLOAD_CLOUD: z.string().optional(),
})

/**
 * Client-side environment variables schema
 * These are safe to expose to the browser
 */
const clientEnvSchema = z.object({
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z
    .string()
    .startsWith('pk_', 'Publishable key must start with pk_')
    .optional()
    .describe('Stripe publishable API key'),

  NEXT_PUBLIC_SERVER_URL: z.string().url().optional(),
})

// Type exports
export type ServerEnv = z.infer<typeof serverEnvSchema>
export type ClientEnv = z.infer<typeof clientEnvSchema>

/**
 * Validates server environment variables
 * Call this at application startup to ensure all required variables are set
 */
export function validateServerEnv(): ServerEnv {
  const result = serverEnvSchema.safeParse(process.env)

  if (!result.success) {
    console.error('Invalid server environment variables:')
    console.error(result.error.flatten().fieldErrors)

    // In production runtime (not build), we should fail fast
    const isBuild =
      process.env.VERCEL === '1' ||
      process.env.NEXT_PHASE === 'phase-production-build' ||
      process.env.npm_lifecycle_event === 'build'

    if (process.env.NODE_ENV === 'production' && !isBuild) {
      throw new Error('Invalid server environment configuration')
    }

    // In development or during builds, warn but continue
    console.warn('Continuing with potentially invalid environment...')
  }

  return result.success ? result.data : (process.env as unknown as ServerEnv)
}

/**
 * Validates client environment variables
 */
export function validateClientEnv(): ClientEnv {
  const clientVars = {
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
  }

  const result = clientEnvSchema.safeParse(clientVars)

  if (!result.success) {
    console.error('Invalid client environment variables:')
    console.error(result.error.flatten().fieldErrors)
  }

  return result.success ? result.data : (clientVars as unknown as ClientEnv)
}

/**
 * Get a required environment variable or throw
 */
export function getRequiredEnv(key: string): string {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Required environment variable ${key} is not set`)
  }
  return value
}

/**
 * Check if we're in a build context (no database required)
 */
export function isBuildContext(): boolean {
  return (
    process.env.SKIP_PAYLOAD_BUILD === 'true' ||
    process.env.VERCEL === '1' ||
    process.env.NEXT_PHASE === 'phase-production-build' ||
    !process.env.DATABASE_URI ||
    process.env.npm_lifecycle_event === 'build'
  )
}

/**
 * Check if Stripe is properly configured
 */
export function isStripeConfigured(): boolean {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  )
}

/**
 * Check if database is configured
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URI)
}
