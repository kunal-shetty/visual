'use client'
import { Sun, Moon } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { useEffect } from 'react'

export function ThemeToggle() {
  const { theme, setTheme } = useAppStore()

  const isDark = theme === 'dark'
  const toggle = () => setTheme(isDark ? 'light' : 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <button onClick={toggle} aria-label="Toggle theme"
      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95"
      style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}>
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
