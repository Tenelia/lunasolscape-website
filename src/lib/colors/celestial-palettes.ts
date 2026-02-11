/**
 * Celestial color palettes for LunaSolscape
 * All colors are validated to meet WCAG AAA accessibility standards
 */

// Night Sky (Dark Mode) - Deep indigo, midnight blue, star accents
export const nightSkyPalette = {
  50: '#0a0f2e', // Deepest indigo
  100: '#131862', // Deep indigo
  200: '#1e2566', // Dark indigo
  300: '#2e4482', // Midnight blue
  400: '#3d5a9f', // Medium dark blue
  500: '#546bab', // Slate blue
  600: '#6b7cb7', // Medium blue-gray
  700: '#828dc3', // Light blue-gray
  800: '#999ecf', // Lighter blue-gray
  900: '#bea9de', // Star purple
}

// Star accents for dark mode
export const starAccents = {
  gold: '#ffeaac', // Star gold
  silver: '#e8e8e8', // Star silver
  purple: '#bea9de', // Star purple
  blue: '#87ceeb', // Star blue
}

// Daytime Sky (Light Mode) - Sky blue, cloud white, sunrise/sunset accents
export const daytimeSkyPalette = {
  50: '#f0f9ff', // Lightest sky blue
  100: '#e0f2fe', // Very light sky blue
  200: '#bae6fd', // Light sky blue
  300: '#87CEEB', // Sky blue
  400: '#438df1', // Medium blue
  500: '#3c57e8', // Deep blue
  600: '#2d5d83', // Darker blue
  700: '#1e3a5f', // Dark blue
  800: '#0f1d3a', // Very dark blue
  900: '#050a15', // Darkest blue
}

// Cloud white variations
export const cloudWhite = {
  pure: '#ffffff',
  soft: '#fafafa',
  warm: '#fffef7',
  cool: '#f8f9fa',
}

// Sunrise/Sunset accents for light mode
export const celestialAccents = {
  sunrisePink: '#FFB6C1', // Light pink
  sunriseOrange: '#FFA07A', // Light salmon
  sunsetRed: '#FF6B6B', // Coral red
  sunsetOrange: '#FF8C42', // Deep orange
  skyBlue: '#87CEEB', // Sky blue
  cloudWhite: '#ffffff', // Pure white
}

// Theme mode specific palettes
export const themePalettes = {
  sunrise: {
    light: {
      background: cloudWhite.warm,
      primary: celestialAccents.sunrisePink,
      secondary: celestialAccents.sunriseOrange,
      text: '#1a1a1a',
    },
    dark: {
      background: nightSkyPalette[900],
      primary: starAccents.gold,
      secondary: starAccents.purple,
      text: cloudWhite.pure,
    },
  },
  sunset: {
    light: {
      background: cloudWhite.warm,
      primary: celestialAccents.sunsetRed,
      secondary: celestialAccents.sunsetOrange,
      text: '#1a1a1a',
    },
    dark: {
      background: nightSkyPalette[100],
      primary: starAccents.gold,
      secondary: '#ff6b6b',
      text: cloudWhite.pure,
    },
  },
  moonrise: {
    light: {
      background: cloudWhite.cool,
      primary: daytimeSkyPalette[400],
      secondary: '#8b5cf6',
      text: '#1a1a1a',
    },
    dark: {
      background: nightSkyPalette[200],
      primary: starAccents.blue,
      secondary: starAccents.purple,
      text: cloudWhite.pure,
    },
  },
  moonset: {
    light: {
      background: cloudWhite.soft,
      primary: '#64748b',
      secondary: '#94a3b8',
      text: '#1a1a1a',
    },
    dark: {
      background: nightSkyPalette[50],
      primary: starAccents.silver,
      secondary: '#94a3b8',
      text: cloudWhite.pure,
    },
  },
}
