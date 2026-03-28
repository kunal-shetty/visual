'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, CheckCircle } from 'lucide-react'
import confetti from 'canvas-confetti'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { Theme, Template } from '@/types'

const roles = ['Designer', 'Engineer', 'Product Manager', 'Educator', 'Marketer', 'Founder', 'Researcher', 'Student']
const themes: { value: Theme; label: string; desc: string }[] = [
  { value: 'light', label: '☀️ Light', desc: 'Airy creative studio' },
  { value: 'dark', label: '🌙 Dark', desc: 'Late-night command centre' },
  { value: 'system', label: '💻 System', desc: 'Follow OS preference' },
]
const templates: { value: Template; label: string; desc: string }[] = [
  { value: 'minimal', label: 'Minimal', desc: 'Clean & elegant' },
  { value: 'corporate', label: 'Corporate', desc: 'Professional & structured' },
  { value: 'gradient', label: 'Gradient', desc: 'Vibrant & energetic' },
  { value: 'glass', label: 'Glass', desc: 'Dark glass morphism' },
]

const stepVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.2 } },
}

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [theme, setTheme] = useState<Theme>('light')
  const [template, setTemplate] = useState<Template>('gradient')
  const [firstTopic, setFirstTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()
  const { setTheme: storeSetTheme, setDefaultTemplate } = useAppStore()

  const finish = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      await supabase.from('profiles').update({
        full_name: name, role, theme, default_template: template, onboarding_complete: true
      }).eq('id', user.id)
    }
    storeSetTheme(theme)
    setDefaultTemplate(template)
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#7B2FFF','#FF3DAA','#3B7BFF'] })
    setTimeout(() => router.push(firstTopic ? `/dashboard?generate=${encodeURIComponent(firstTopic)}` : '/dashboard'), 1500)
  }

  const steps = [
    { num: 1, title: 'Create Account', subtitle: "Let's get started with the basics." },
    { num: 2, title: 'About You', subtitle: 'Help us personalize your experience.' },
    { num: 3, title: 'Choose Theme', subtitle: 'Pick your visual environment.' },
    { num: 4, title: 'Preferences', subtitle: 'Set your default presentation style.' },
    { num: 5, title: 'First Deck', subtitle: "Let's create something amazing together." },
  ]
  const current = steps[step - 1]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12" style={{ background: 'var(--c-bg)' }}>
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
          <Sparkles size={16} className="text-white" />
        </div>
        <span className="font-bold text-xl" style={{ color: 'var(--c-text-1)' }}>Visual</span>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-10">
        {steps.map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${step > s.num ? 'text-white' : step === s.num ? 'text-white' : ''}`}
              style={{
                background: step > s.num ? 'var(--c-green)' : step === s.num ? 'var(--c-primary)' : 'var(--c-surface-2)',
                color: step <= s.num ? step === s.num ? 'white' : 'var(--c-text-3)' : 'white',
              }}>
              {step > s.num ? <CheckCircle size={16} /> : s.num}
            </div>
            {s.num < 5 && <div className="w-8 h-px transition-all duration-300" style={{ background: step > s.num ? 'var(--c-green)' : 'var(--c-border)' }} />}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-lg p-10 rounded-3xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', boxShadow: 'var(--shadow-lg)' }}>
        <AnimatePresence mode="wait">
          <motion.div key={step} variants={stepVariants} initial="enter" animate="center" exit="exit">
            <h2 className="font-serif text-3xl font-bold mb-2" style={{ color: 'var(--c-text-1)' }}>{current.title}</h2>
            <p className="mb-8 text-sm" style={{ color: 'var(--c-text-2)' }}>{current.subtitle}</p>

            {step === 1 && (
              <div className="space-y-4">
                <Input label="Full name" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" autoFocus />
                <p className="text-sm" style={{ color: 'var(--c-text-3)' }}>You can always update this in settings later.</p>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-2 gap-3">
                {roles.map((r) => (
                  <motion.button key={r} onClick={() => setRole(r)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="p-3 rounded-xl text-sm font-medium text-left transition-all"
                    style={{
                      background: role === r ? 'var(--c-primary)' : 'var(--c-surface-2)',
                      color: role === r ? 'white' : 'var(--c-text-2)',
                      border: `1.5px solid ${role === r ? 'var(--c-primary)' : 'var(--c-border)'}`,
                    }}>
                    {r}
                  </motion.button>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                {themes.map((t) => (
                  <motion.button key={t.value} onClick={() => setTheme(t.value)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full p-4 rounded-xl text-left flex items-center justify-between transition-all"
                    style={{
                      background: theme === t.value ? 'var(--c-surface-2)' : 'transparent',
                      border: `1.5px solid ${theme === t.value ? 'var(--c-primary)' : 'var(--c-border)'}`,
                    }}>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>{t.label}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>{t.desc}</div>
                    </div>
                    {theme === t.value && <CheckCircle size={18} style={{ color: 'var(--c-primary)' }} />}
                  </motion.button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-2 gap-3">
                {templates.map((t) => (
                  <motion.button key={t.value} onClick={() => setTemplate(t.value)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="p-4 rounded-xl text-left transition-all"
                    style={{
                      background: template === t.value ? 'var(--c-surface-2)' : 'transparent',
                      border: `1.5px solid ${template === t.value ? 'var(--c-primary)' : 'var(--c-border)'}`,
                    }}>
                    <div className="font-semibold text-sm mb-1" style={{ color: 'var(--c-text-1)' }}>{t.label}</div>
                    <div className="text-xs" style={{ color: 'var(--c-text-3)' }}>{t.desc}</div>
                  </motion.button>
                ))}
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <Input label="What's your first presentation about?" value={firstTopic} onChange={e => setFirstTopic(e.target.value)}
                  placeholder="e.g. Introduction to Machine Learning" />
                <p className="text-sm" style={{ color: 'var(--c-text-3)' }}>Skip this and create from your dashboard anytime.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3 mt-10">
          {step > 1 && (
            <Button variant="ghost" onClick={() => setStep(s => s - 1)} className="flex-1">Back</Button>
          )}
          <Button onClick={step < 5 ? () => setStep(s => s + 1) : finish} loading={loading} className="flex-1">
            {step < 5 ? 'Continue' : '✦ Start creating'}
          </Button>
        </div>
      </div>
    </div>
  )
}
