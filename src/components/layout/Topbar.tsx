'use client'
import { Bell } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export function Topbar() {
  return (
    <header className="flex items-center justify-between px-6 py-4 h-16 flex-shrink-0"
      style={{ background: 'var(--c-surface)', borderBottom: '1px solid var(--c-border)' }}>
      <div className="lg:hidden">
        <span className="font-bold text-lg gradient-text">Visual</span>
      </div>
      <div className="hidden lg:block" />
      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-xl flex items-center justify-center relative transition-all hover:scale-110"
          style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}>
          <Bell size={16} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--c-primary)' }} />
        </button>
        <ThemeToggle />
        <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center text-white text-sm font-bold">
          V
        </div>
      </div>
    </header>
  )
}
