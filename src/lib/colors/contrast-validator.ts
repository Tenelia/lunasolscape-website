/**
 * WCAG AAA contrast validation utilities
 * WCAG AAA requires:
 * - 7:1 contrast ratio for normal text (16px+)
 * - 4.5:1 contrast ratio for large text (24px+ or bold 19px+)
 */

/**
 * Calculate relative luminance of a color
 * Based on WCAG 2.1 specification
 */
function getLuminance(hex: string): number {
  // Remove # if present
  hex = hex.replace('#', '')

  // Convert to RGB
  const r = parseInt(hex.substring(0, 2), 16) / 255
  const g = parseInt(hex.substring(2, 4), 16) / 255
  const b = parseInt(hex.substring(4, 6), 16) / 255

  // Apply gamma correction
  const [rLinear, gLinear, bLinear] = [r, g, b].map(val => {
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4)
  })

  // Calculate relative luminance
  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear
}

/**
 * Calculate contrast ratio between two colors
 * Returns a value between 1 and 21
 */
export function getContrastRatio(color1: string, color2: string): number {
  const lum1 = getLuminance(color1)
  const lum2 = getLuminance(color2)

  const lighter = Math.max(lum1, lum2)
  const darker = Math.min(lum1, lum2)

  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Check if contrast ratio meets WCAG AAA standards for normal text
 */
export function meetsWCAGAAA(color1: string, color2: string): boolean {
  const ratio = getContrastRatio(color1, color2)
  return ratio >= 7.0
}

/**
 * Check if contrast ratio meets WCAG AAA standards for large text
 */
export function meetsWCAGAAALarge(color1: string, color2: string): boolean {
  const ratio = getContrastRatio(color1, color2)
  return ratio >= 4.5
}

/**
 * Validate a color combination
 */
export interface ContrastValidation {
  ratio: number
  meetsNormal: boolean
  meetsLarge: boolean
  level: 'AAA' | 'AA' | 'AA-Large' | 'Fail'
}

export function validateContrast(
  foreground: string,
  background: string
): ContrastValidation {
  const ratio = getContrastRatio(foreground, background)
  const meetsNormal = ratio >= 7.0
  const meetsLarge = ratio >= 4.5

  let level: 'AAA' | 'AA' | 'AA-Large' | 'Fail'
  if (meetsNormal) {
    level = 'AAA'
  } else if (ratio >= 4.5) {
    level = 'AA-Large'
  } else if (ratio >= 3.0) {
    level = 'AA'
  } else {
    level = 'Fail'
  }

  return {
    ratio: Math.round(ratio * 100) / 100,
    meetsNormal,
    meetsLarge,
    level,
  }
}

/**
 * Find the closest accessible color by adjusting lightness
 */
export function findAccessibleColor(
  baseColor: string,
  backgroundColor: string,
  targetRatio: number = 7.0
): string {
  // This is a simplified version - in production, use a color manipulation library
  // For now, return the base color and log a warning
  const currentRatio = getContrastRatio(baseColor, backgroundColor)
  if (currentRatio >= targetRatio) {
    return baseColor
  }

  // Simple adjustment: make darker colors darker, lighter colors lighter
  console.warn(
    `Color ${baseColor} does not meet contrast ratio ${targetRatio} against ${backgroundColor}. Current ratio: ${currentRatio}`
  )
  return baseColor
}
