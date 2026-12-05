import { Moon, Sun } from 'lucide-react'
import { Button } from '../Button'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle() {
  const [theme, toggleTheme] = useTheme()
  const label = theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'

  return (
    <Button
      color="transparent"
      icon={theme === 'dark' ? <Sun /> : <Moon />}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    />
  )
}
