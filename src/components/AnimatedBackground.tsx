'use client'

import { useTheme } from './ThemeProvider'

export function AnimatedBackground() {
  const { isDark } = useTheme()

  const getGradientColors = () => {
    // Light mode: sunrise palette, Dark mode: moonrise palette
    return isDark
      ? 'from-blue-900/30 via-purple-900/30 to-indigo-900/30'
      : 'from-pink-200/40 via-orange-200/40 to-yellow-200/40'
  }

  const getSecondaryGradient = () => {
    // Light mode: sunrise palette, Dark mode: moonrise palette
    return isDark
      ? 'from-indigo-800/25 via-blue-800/25 to-cyan-800/25'
      : 'from-orange-300/35 via-pink-300/35 to-red-300/35'
  }

  const getTertiaryGradient = () => {
    // Light mode: sunrise palette, Dark mode: moonrise palette
    return isDark
      ? 'from-cyan-800/20 via-purple-800/20 to-blue-800/20'
      : 'from-yellow-300/30 via-orange-300/30 to-pink-300/30'
  }

  return (
    <div className='fixed inset-0 -z-10 overflow-hidden'>
      {/* Primary animated gradient - moves horizontally */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${getGradientColors()} animate-gradient-x`}
        style={{
          backgroundSize: '400% 400%',
        }}
      />

      {/* Secondary animated gradient - moves vertically */}
      <div
        className={`absolute inset-0 bg-gradient-to-tl ${getSecondaryGradient()} animate-gradient-y`}
        style={{
          backgroundSize: '400% 400%',
        }}
      />

      {/* Tertiary gradient for more depth - slower diagonal movement */}
      <div
        className={`absolute inset-0 bg-gradient-to-tr ${getTertiaryGradient()}`}
        style={{
          backgroundSize: '600% 600%',
          animation: 'gradient-diagonal 25s ease infinite',
        }}
      />

      {/* Subtle overlay for texture */}
      <div
        className='absolute inset-0 opacity-20'
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, rgba(255,255,255,0.05) 0%, transparent 50%)`,
        }}
      />
    </div>
  )
}
