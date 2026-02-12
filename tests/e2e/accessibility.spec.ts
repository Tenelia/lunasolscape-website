/**
 * Playwright Accessibility Tests
 *
 * Tests using @axe-core/playwright for automated accessibility scanning
 * Reference: https://github.com/microsoft/playwright/blob/main/docs/src/accessibility-testing-js.md
 *
 * WCAG Guidelines tested:
 * - wcag2a: Level A criteria
 * - wcag2aa: Level AA criteria
 * - wcag21aa: WCAG 2.1 Level AA criteria
 */

import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility Tests', () => {
  test.describe('Homepage', () => {
    test('should have no automatically detectable accessibility issues', async ({
      page,
    }) => {
      await page.goto('/')

      // Wait for page to fully load
      await page.waitForLoadState('networkidle')

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()

      // Log violations for debugging
      if (accessibilityScanResults.violations.length > 0) {
        console.log('Accessibility violations found:')
        accessibilityScanResults.violations.forEach((violation) => {
          console.log(`- ${violation.id}: ${violation.description}`)
          console.log(`  Impact: ${violation.impact}`)
          console.log(`  Nodes: ${violation.nodes.length}`)
        })
      }

      expect(accessibilityScanResults.violations).toEqual([])
    })

    test('should have proper heading hierarchy', async ({ page }) => {
      await page.goto('/')

      // Check for h1 element
      const h1Count = await page.locator('h1').count()
      expect(h1Count).toBeGreaterThanOrEqual(1)

      // Check headings are in proper order (no skipping levels)
      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a'])
        .include('h1, h2, h3, h4, h5, h6')
        .analyze()

      const headingViolations = accessibilityScanResults.violations.filter(
        (v) => v.id === 'heading-order'
      )
      expect(headingViolations).toHaveLength(0)
    })

    test('should have sufficient color contrast', async ({ page }) => {
      await page.goto('/')

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2aa'])
        .analyze()

      // Filter for color contrast violations specifically
      const contrastViolations = accessibilityScanResults.violations.filter(
        (v) => v.id === 'color-contrast'
      )

      if (contrastViolations.length > 0) {
        console.log('Color contrast violations:')
        contrastViolations.forEach((violation) => {
          violation.nodes.forEach((node) => {
            console.log(`  - ${node.html}`)
            console.log(`    ${node.failureSummary}`)
          })
        })
      }

      expect(contrastViolations).toHaveLength(0)
    })
  })

  test.describe('Products Page', () => {
    test('should have no accessibility issues', async ({ page }) => {
      await page.goto('/products')
      await page.waitForLoadState('networkidle')

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  })

  test.describe('Cart Page', () => {
    test('should have no accessibility issues', async ({ page }) => {
      await page.goto('/cart')
      await page.waitForLoadState('networkidle')

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  })

  test.describe('About Page', () => {
    test('should have no accessibility issues', async ({ page }) => {
      await page.goto('/about')
      await page.waitForLoadState('networkidle')

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  })

  test.describe('Keyboard Navigation', () => {
    test('should allow keyboard navigation through main elements', async ({
      page,
    }) => {
      await page.goto('/')

      // Tab through interactive elements
      await page.keyboard.press('Tab')

      // Check that something is focused
      const focusedElement = await page.evaluate(
        () => document.activeElement?.tagName
      )
      expect(focusedElement).toBeTruthy()

      // Tab several more times and ensure focus moves
      const focusedElements: string[] = []
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press('Tab')
        const tag = await page.evaluate(
          () => document.activeElement?.tagName || ''
        )
        focusedElements.push(tag)
      }

      // Should have navigated through multiple elements
      expect(focusedElements.some((el) => el !== '')).toBe(true)
    })

    test('should have visible focus indicators', async ({ page }) => {
      await page.goto('/')

      // Tab to first interactive element
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')

      // Take screenshot of focused state for visual verification
      await page.screenshot({
        path: 'test-results/focus-indicator.png',
        fullPage: false,
      })
    })
  })

  test.describe('Dark Mode', () => {
    test('should maintain accessibility in dark mode', async ({ page }) => {
      await page.goto('/')

      // Emulate dark mode preference
      await page.emulateMedia({ colorScheme: 'dark' })

      // Wait for theme to apply
      await page.waitForTimeout(500)

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze()

      // Filter for color contrast which may differ in dark mode
      const contrastViolations = results.violations.filter(
        (v) => v.id === 'color-contrast'
      )

      expect(contrastViolations).toHaveLength(0)
    })
  })
})
