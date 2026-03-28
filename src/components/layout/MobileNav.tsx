'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Plus, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { href: '/dashboard?new=1', icon: Plus, label: 'New', primary: true },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export function MobileNav() {
  const pathname = usePathname()
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-4 h-16"
      style={{ background: 'var(--c-surface)', borderTop: '1px solid var(--c-border)', backdropFilter: 'blur(20px)' }}>
      {tabs.map(({ href, icon: Icon, label, primary }) => {
        const active = pathname === href.split('?')[0]
        return (
          <Link key={href} href={href}
            className={cn('flex flex-col items-center gap-1 min-w-[44px] min-h-[44px] justify-center transition-all', active ? 'scale-110' : 'opacity-60')}>
            {primary ? (
              <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
                <Icon size={22} className="text-white" />
              </div>
            ) : (
              <>
                <Icon size={22} style={{ color: active ? 'var(--c-primary)' : 'var(--c-text-3)' }} />
                <span className="text-xs font-medium" style={{ color: active ? 'var(--c-primary)' : 'var(--c-text-3)' }}>{label}</span>
              </>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
