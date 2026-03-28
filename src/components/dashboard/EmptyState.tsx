'use client'
import { motion } from 'framer-motion'
import { Sparkles, LayoutDashboard, CheckCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { Presentation } from '@/types'

export function EmptyState({ onGenerate }: { onGenerate: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
      className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-6 animate-float">
        <Sparkles size={36} className="text-white" />
      </div>
      <h2 className="font-serif text-2xl font-bold mb-3" style={{ color: 'var(--c-text-1)' }}>
        Your first deck awaits
      </h2>
      <p className="text-sm max-w-xs mb-8" style={{ color: 'var(--c-text-3)' }}>
        Describe any topic and AI will craft a stunning, animated presentation in seconds.
      </p>
      <Button onClick={onGenerate} size="lg">
        <Sparkles size={18} />
        Generate your first deck
      </Button>
    </motion.div>
  )
}

export function StatsBar({ presentations }: { presentations: Presentation[] }) {
  const total = presentations.length
  const complete = presentations.filter(p => p.status === 'complete' || p.status === 'published').length
  const totalSlides = presentations.reduce((acc, p) => acc + (p.slide_count || 0), 0)

  const stats = [
    { icon: LayoutDashboard, label: 'Total decks', value: total },
    { icon: CheckCircle, label: 'Complete', value: complete },
    { icon: Clock, label: 'Slides created', value: totalSlides },
  ]

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-3 p-4 rounded-xl"
          style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <Icon size={16} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-lg" style={{ color: 'var(--c-text-1)' }}>{value}</div>
            <div className="text-xs" style={{ color: 'var(--c-text-3)' }}>{label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
