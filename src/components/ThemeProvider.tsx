'use client'

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'
import { getThemeColors } from '@/lib/colors/theme-mapper'

export type Theme = 'light' | 'dark' | 'system'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  isDark: boolean
  colors: ReturnType<typeof getThemeColors>
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('system')
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme

    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    const root = window.document.documentElement

    // Remove previous theme classes
    root.classList.remove('light', 'dark')

    // Determine if should be dark
    let shouldBeDark = false
    if (theme === 'dark') {
      shouldBeDark = true
    } else if (theme === 'light') {
      shouldBeDark = false
    } else {
      // system
      shouldBeDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    }

    setIsDark(shouldBeDark)

    if (shouldBeDark) {
      root.classList.add('dark')
      root.classList.add('theme-moonrise')
      root.classList.remove('theme-sunrise')
    } else {
      root.classList.add('light')
      root.classList.add('theme-sunrise')
      root.classList.remove('theme-moonrise')
    }

    // Save to localStorage
    localStorage.setItem('theme', theme)
  }, [theme])

  // Use sunrise palette for light mode, moonrise for dark mode
  const colors = getThemeColors(isDark)

  const value: ThemeContextType = {
    theme,
    setTheme,
    isDark,
    colors,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
