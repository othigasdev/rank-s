import { useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'theme'

function getInitialTheme(): Theme {
  const salvo = localStorage.getItem(THEME_STORAGE_KEY)
  return salvo === 'light' ? 'light' : 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  function toggleTheme() {
    setTheme((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }

  return [theme, toggleTheme] as const
}
