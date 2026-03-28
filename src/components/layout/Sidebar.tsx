'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Settings, LogOut, Sparkles, HelpCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
  { href: '/dashboard/help', icon: HelpCircle, label: 'Help' },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const signOut = async () => {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  return (
    <aside className="hidden lg:flex flex-col w-60 h-screen"
      style={{ background: 'var(--c-surface)', borderRight: '1px solid var(--c-border)' }}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-5" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
          <Sparkles size={16} className="text-white" />
        </div>
        <span className="font-bold text-lg" style={{ color: 'var(--c-text-1)' }}>Visual</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href}
              className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200', active ? 'shadow-xs' : 'hover:opacity-80')}
              style={{
                background: active ? 'var(--c-surface-2)' : 'transparent',
                color: active ? 'var(--c-primary)' : 'var(--c-text-2)',
                borderLeft: active ? '3px solid var(--c-primary)' : '3px solid transparent',
              }}>
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Sign out */}
      <div className="p-4" style={{ borderTop: '1px solid var(--c-border)' }}>
        <button onClick={signOut}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
          style={{ color: 'var(--c-text-3)' }}>
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
