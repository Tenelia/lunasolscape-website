/**
 * Vitest configuration for unit and integration tests
 * Reference: https://main.vitest.dev/guide/features
 */

import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    // Use jsdom for DOM testing (React components)
    environment: 'jsdom',
    // Enable global test functions (describe, it, expect)
    globals: true,
    // Setup files run before each test file
    setupFiles: ['./tests/setup.tsx'],
    // Test file patterns
    include: ['tests/**/*.test.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
    // Exclude patterns
    exclude: ['node_modules', 'tests/e2e/**'],
    // Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/*.test.{ts,tsx}',
        'src/payload-types.ts',
      ],
    },
    // Timeout for tests
    testTimeout: 10000,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
