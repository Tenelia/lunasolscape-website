/**
 * Maps theme to validated celestial color sets
 * Light mode uses sunrise palette, dark mode uses moonrise palette
 */

import { themePalettes } from './celestial-palettes'

export interface ThemeColors {
  background: string
  foreground: string
  primary: string
  secondary: string
  muted: string
  accent: string
}

export function getThemeColors(isDark: boolean): ThemeColors {
  // Use sunrise palette for light mode, moonrise palette for dark mode
  const palette = isDark ? themePalettes.moonrise : themePalettes.sunrise
  const theme = isDark ? palette.dark : palette.light

  return {
    background: theme.background,
    foreground: theme.text,
    primary: theme.primary,
    secondary: theme.secondary,
    muted: isDark ? '#94a3b8' : '#64748b',
    accent: isDark ? '#bea9de' : '#87CEEB',
  }
}

export function getGradientColors(isDark: boolean): string[] {
  // Light mode: sunrise gradients, Dark mode: moonrise gradients
  if (isDark) {
    // Moonrise palette for dark mode
    return ['#87ceeb', '#bea9de', '#546bab']
  } else {
    // Sunrise palette for light mode
    return ['#FFB6C1', '#FFA07A', '#FFD700']
  }
}
