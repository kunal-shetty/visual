'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Palette, Sliders } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/lib/store'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { templateConfig } from '@/lib/utils'
import type { Theme, Template } from '@/types'

const themes: { value: Theme; label: string }[] = [
  { value: 'light', label: '☀️ Light' },
  { value: 'dark', label: '🌙 Dark' },
  { value: 'system', label: '💻 System' },
]

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'defaults', label: 'Defaults', icon: Sliders },
]

export default function SettingsPage() {
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [activeSection, setActiveSection] = useState('profile')
  const { theme, setTheme, defaultTemplate, setDefaultTemplate } = useAppStore()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setName(user.user_metadata?.full_name || '')
    })
  }, [supabase])

  const save = async () => {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      await supabase.from('profiles').update({ full_name: name, theme, default_template: defaultTemplate }).eq('id', user.id)
    }
    setSaving(false)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-serif text-3xl font-bold mb-8" style={{ color: 'var(--c-text-1)' }}>Settings</h1>

      <div className="flex gap-6">
        {/* Nav */}
        <nav className="w-44 flex-shrink-0 space-y-1">
          {sections.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveSection(id)}
              className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all"
              style={{
                background: activeSection === id ? 'var(--c-surface-2)' : 'transparent',
                color: activeSection === id ? 'var(--c-primary)' : 'var(--c-text-2)',
                borderLeft: `3px solid ${activeSection === id ? 'var(--c-primary)' : 'transparent'}`,
              }}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="flex-1 p-6 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
          <motion.div key={activeSection} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {activeSection === 'profile' && (
              <>
                <h2 className="font-semibold text-lg" style={{ color: 'var(--c-text-1)' }}>Profile</h2>
                <Input label="Display name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
              </>
            )}

            {activeSection === 'appearance' && (
              <>
                <h2 className="font-semibold text-lg" style={{ color: 'var(--c-text-1)' }}>Theme</h2>
                <div className="grid grid-cols-3 gap-3">
                  {themes.map(t => (
                    <button key={t.value} onClick={() => setTheme(t.value)}
                      className="p-3 rounded-xl text-sm font-medium transition-all hover:scale-105"
                      style={{
                        background: theme === t.value ? 'var(--c-surface-2)' : 'transparent',
                        border: `1.5px solid ${theme === t.value ? 'var(--c-primary)' : 'var(--c-border)'}`,
                        color: 'var(--c-text-1)',
                      }}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeSection === 'defaults' && (
              <>
                <h2 className="font-semibold text-lg" style={{ color: 'var(--c-text-1)' }}>Default Template</h2>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.entries(templateConfig) as [Template, typeof templateConfig[Template]][]).map(([key, cfg]) => (
                    <button key={key} onClick={() => setDefaultTemplate(key)}
                      className="p-3 rounded-xl text-left transition-all hover:scale-[1.02]"
                      style={{
                        background: defaultTemplate === key ? 'var(--c-surface-2)' : 'transparent',
                        border: `1.5px solid ${defaultTemplate === key ? 'var(--c-primary)' : 'var(--c-border)'}`,
                      }}>
                      <div className="text-sm font-semibold" style={{ color: 'var(--c-text-1)' }}>{cfg.label}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>{cfg.desc}</div>
                    </button>
                  ))}
                </div>
              </>
            )}

            <Button onClick={save} loading={saving}>Save changes</Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
