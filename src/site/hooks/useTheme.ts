import { useEffect, useState } from 'react'
import { site } from '../../config/site'

export type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(site.storageKeys.theme)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage disabled: follow the system.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', site.themeColor[theme])
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(site.storageKeys.theme, next)
    } catch {
      // The choice still applies to this visit.
    }
    setTheme(next)
  }

  return { theme, toggleTheme }
}
