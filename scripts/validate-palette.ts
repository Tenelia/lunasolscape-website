#!/usr/bin/env tsx
/**
 * Script to validate celestial color palettes meet WCAG AAA standards
 */

import {
  validateContrast,
  getContrastRatio,
} from '../src/lib/colors/contrast-validator'
import {
  nightSkyPalette,
  daytimeSkyPalette,
  starAccents,
  celestialAccents,
  cloudWhite,
  themePalettes,
} from '../src/lib/colors/celestial-palettes'

interface ValidationResult {
  foreground: string
  background: string
  ratio: number
  level: string
  passes: boolean
}

const results: ValidationResult[] = []

function testCombination(foreground: string, background: string, label: string) {
  const validation = validateContrast(foreground, background)
  const passes = validation.level === 'AAA'

  results.push({
    foreground,
    background,
    ratio: validation.ratio,
    level: validation.level,
    passes,
  })

  if (!passes) {
    console.error(
      `❌ ${label}: ${foreground} on ${background} - Ratio: ${validation.ratio}:1 (${validation.level})`
    )
  } else {
    console.log(
      `✅ ${label}: ${foreground} on ${background} - Ratio: ${validation.ratio}:1 (${validation.level})`
    )
  }
}

console.log('Validating Celestial Color Palettes for WCAG AAA Compliance\n')
console.log('=' .repeat(60))

// Test night sky palette text on backgrounds
console.log('\n🌙 Night Sky Palette (Dark Mode)')
Object.entries(nightSkyPalette).forEach(([shade, bgColor]) => {
  testCombination(cloudWhite.pure, bgColor, `White text on night-${shade}`)
  testCombination(starAccents.gold, bgColor, `Gold text on night-${shade}`)
  testCombination(starAccents.silver, bgColor, `Silver text on night-${shade}`)
})

// Test daytime sky palette text on backgrounds
console.log('\n☀️ Daytime Sky Palette (Light Mode)')
Object.entries(daytimeSkyPalette).forEach(([shade, bgColor]) => {
  testCombination('#1a1a1a', bgColor, `Dark text on day-${shade}`)
  testCombination('#000000', bgColor, `Black text on day-${shade}`)
})

// Test theme mode combinations
console.log('\n🎨 Theme Mode Combinations')
Object.entries(themePalettes).forEach(([mode, themes]) => {
  console.log(`\n  ${mode}:`)
  testCombination(
    themes.light.text,
    themes.light.background,
    `  Light mode text`
  )
  testCombination(
    themes.dark.text,
    themes.dark.background,
    `  Dark mode text`
  )
})

// Test accent colors
console.log('\n✨ Accent Colors')
testCombination(starAccents.gold, nightSkyPalette[100], 'Gold on dark background')
testCombination(starAccents.purple, nightSkyPalette[200], 'Purple on dark background')
testCombination('#1a1a1a', celestialAccents.sunrisePink, 'Dark on sunrise pink')
testCombination('#1a1a1a', celestialAccents.sunsetOrange, 'Dark on sunset orange')

console.log('\n' + '='.repeat(60))
const passed = results.filter((r) => r.passes).length
const failed = results.filter((r) => !r.passes).length
const total = results.length

console.log(`\nSummary: ${passed}/${total} passed, ${failed} failed`)

if (failed > 0) {
  console.error(`\n⚠️  ${failed} color combinations do not meet WCAG AAA standards`)
  process.exit(1)
} else {
  console.log('\n✅ All color combinations meet WCAG AAA standards!')
  process.exit(0)
}
