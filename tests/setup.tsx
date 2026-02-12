/**
 * Vitest setup file
 * Runs before each test file
 */

import '@testing-library/jest-dom'
import React from 'react'
import { vi, beforeAll, afterAll, afterEach } from 'vitest'

// Mock Next.js router if needed
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

// Mock Next.js image component
vi.mock('next/image', () => ({
  default: function MockImage(props: React.ComponentProps<'img'>) {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Global test utilities
beforeAll(() => {
  // Setup code that runs once before all tests
})

afterAll(() => {
  // Cleanup code that runs once after all tests
})

afterEach(() => {
  // Cleanup code that runs after each test
  vi.clearAllMocks()
})
