'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Sparkles, Clock, Layers } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { templateConfig, slideCountLabel } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import type { Duration, Template } from '@/types'

const durations: Duration[] = [2, 5, 10, 15, 20]

export default function DashboardPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  const [topic, setTopic] = useState(searchParams.get('generate') || '')
  const [duration, setDuration] = useState<Duration>(5)
  const [template, setTemplate] = useState<Template>('gradient')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState<'input' | 'generating'>('input')
  const [dots, setDots] = useState(0)

  // animated dots
  useEffect(() => {
    if (step !== 'generating') return
    const i = setInterval(() => setDots(d => (d + 1) % 4), 400)
    return () => clearInterval(i)
  }, [step])

  const generate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setStep('generating')
    setError('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, duration, template }),
      })

      if (!res.ok) throw new Error('Generation failed')

      const presentation = await res.json()

      // redirect to editor
      router.push(`/editor/${presentation.id}`)

    } catch (e: any) {
      setError(e.message || 'Something went wrong')
      setStep('input')
    } finally {
      setLoading(false)
    }
  }

  return (
  <div className=" flex flex-col px-6 py-6">
    
    {/* Header */}
    <div className="flex items-center justify-between">
     

      {/* Optional: back button later */}
      {/* <Button variant="ghost" onClick={() => router.push('/dashboard')}>
        Back
      </Button> */}
    </div>

    {/* Content */}
    <div className="flex-1 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >

        {step === 'input' ? (
          <div className="space-y-6">
            
            {/* Topic */}
            <Input
              label="Presentation topic"
              value={topic}
              onChange={e => {
                setTopic(e.target.value)
                setError('')
              }}
              placeholder="e.g. Future of AI in Healthcare"
              error={error}
              autoFocus
            />

            {/* Duration */}
            <div>
              <label className="flex items-center gap-2 text-sm mb-3">
                <Clock size={14} /> Duration
              </label>

              <div className="flex gap-3 flex-wrap">
                {durations.map(d => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className="px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{
                      background: duration === d ? 'var(--c-primary)' : 'var(--c-surface-2)',
                      color: duration === d ? 'white' : 'var(--c-text-2)',
                    }}
                  >
                    {d} min
                  </button>
                ))}
              </div>

              <p className="text-xs mt-2 text-[var(--c-text-3)]">
                {slideCountLabel(duration)}
              </p>
            </div>

            {/* Template */}
            <div>
              <label className="flex items-center gap-2 text-sm mb-3">
                <Layers size={14} /> Template
              </label>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(templateConfig).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => setTemplate(key as Template)}
                    className="p-4 rounded-xl text-left transition-all hover:scale-[1.02]"
                    style={{
                      background: template === key ? 'var(--c-surface-2)' : 'transparent',
                      border: `1.5px solid ${
                        template === key ? 'var(--c-primary)' : 'var(--c-border)'
                      }`,
                    }}
                  >
                    <div className="text-sm font-semibold">{cfg.label}</div>
                    <div className="text-xs mt-1 text-[var(--c-text-3)]">
                      {cfg.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate */}
            <Button
              onClick={generate}
              loading={loading}
              className="w-full"
              size="lg"
            >
              <Sparkles size={18} />
              Generate presentation
            </Button>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">

            {/* Animation */}
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 rounded-full gradient-primary opacity-20 animate-ping" />
              <div className="relative w-24 h-24 rounded-full gradient-primary flex items-center justify-center">
                <Sparkles size={36} className="text-white animate-pulse" />
              </div>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl font-bold">
                Creating your deck{'.'.repeat(dots)}
              </h2>
              <p className="text-sm text-[var(--c-text-3)] mt-2">
                Generating {slideCountLabel(duration)} about "{topic}"
              </p>
            </div>

            {/* Dots */}
            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full gradient-primary animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>

          </div>
        )}

      </motion.div>
    </div>
  </div>
)
}