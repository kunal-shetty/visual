'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Clock, Layers } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { templateConfig, slideCountLabel, cn } from '@/lib/utils'
import type { Duration, Template, Presentation } from '@/types'

const durations: Duration[] = [2, 5, 10, 15, 20]

interface Props {
  open: boolean
  onClose: () => void
  onCreated: (p: Presentation) => void
  initialTopic?: string
}

export function GenerateModal({ open, onClose, onCreated, initialTopic = '' }: Props) {
  const [topic, setTopic] = useState(initialTopic)
  const [duration, setDuration] = useState<Duration>(5)
  const [template, setTemplate] = useState<Template>('gradient')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState<'input' | 'generating'>('input')
  const [dots, setDots] = useState(0)

  useEffect(() => { if (initialTopic) setTopic(initialTopic) }, [initialTopic])
  useEffect(() => {
    if (step !== 'generating') return
    const i = setInterval(() => setDots(d => (d + 1) % 4), 400)
    return () => clearInterval(i)
  }, [step])

  const generate = async () => {
    if (!topic.trim()) { setError('Please enter a topic'); return }
    setLoading(true); setStep('generating'); setError('')
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, duration, template }),
      })
      if (!res.ok) throw new Error('Generation failed')
      const presentation = await res.json()
      onCreated(presentation)
    } catch (e: any) {
      setError(e.message || 'Something went wrong')
      setStep('input')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => { if (!loading) { setTopic(''); setStep('input'); setError(''); onClose() } }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleClose} />

          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative w-full max-w-lg rounded-2xl overflow-hidden z-10"
            style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', boxShadow: 'var(--shadow-lg)' }}>

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4" style={{ borderBottom: '1px solid var(--c-border)' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <h2 className="font-serif text-xl font-bold" style={{ color: 'var(--c-text-1)' }}>
                  {step === 'generating' ? 'Generating...' : 'New Presentation'}
                </h2>
              </div>
              {!loading && (
                <button onClick={handleClose} className="p-1.5 rounded-lg transition-all hover:scale-110"
                  style={{ color: 'var(--c-text-3)', background: 'var(--c-surface-2)' }}>
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {step === 'input' ? (
                  <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    <Input label="Presentation topic" value={topic} onChange={e => { setTopic(e.target.value); setError('') }}
                      placeholder="e.g. The Future of Renewable Energy" error={error} autoFocus />

                    {/* Duration */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: 'var(--c-text-2)' }}>
                        <Clock size={14} /> Duration
                      </label>
                      <div className="flex gap-2 flex-wrap">
                        {durations.map(d => (
                          <button key={d} onClick={() => setDuration(d)}
                            className="flex-1 min-w-[56px] py-2 rounded-xl text-sm font-medium transition-all hover:scale-105"
                            style={{
                              background: duration === d ? 'var(--c-primary)' : 'var(--c-surface-2)',
                              color: duration === d ? 'white' : 'var(--c-text-2)',
                              border: `1.5px solid ${duration === d ? 'var(--c-primary)' : 'var(--c-border)'}`,
                            }}>
                            {d}m
                          </button>
                        ))}
                      </div>
                      <p className="text-xs mt-2" style={{ color: 'var(--c-text-3)' }}>{slideCountLabel(duration)}</p>
                    </div>

                    {/* Template */}
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: 'var(--c-text-2)' }}>
                        <Layers size={14} /> Template
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {(Object.entries(templateConfig) as [Template, typeof templateConfig[Template]][]).map(([key, cfg]) => (
                          <button key={key} onClick={() => setTemplate(key)}
                            className="p-3 rounded-xl text-left transition-all hover:scale-[1.02]"
                            style={{
                              background: template === key ? 'var(--c-surface-2)' : 'transparent',
                              border: `1.5px solid ${template === key ? 'var(--c-primary)' : 'var(--c-border)'}`,
                            }}>
                            <div className="text-sm font-semibold" style={{ color: 'var(--c-text-1)' }}>{cfg.label}</div>
                            <div className="text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>{cfg.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button onClick={generate} loading={loading} className="w-full" size="lg">
                      <Sparkles size={18} />
                      Generate presentation
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div key="generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-8 text-center space-y-6">
                    <div className="relative w-20 h-20 mx-auto">
                      <div className="absolute inset-0 rounded-full gradient-primary opacity-20 animate-ping" />
                      <div className="relative w-20 h-20 rounded-full gradient-primary flex items-center justify-center">
                        <Sparkles size={32} className="text-white animate-pulse" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold mb-2" style={{ color: 'var(--c-text-1)' }}>
                        Creating your deck{'.'.repeat(dots)}
                      </h3>
                      <p className="text-sm" style={{ color: 'var(--c-text-3)' }}>
                        AI is crafting {slideCountLabel(duration)} about &ldquo;{topic}&rdquo;
                      </p>
                    </div>
                    <div className="flex justify-center gap-2">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full gradient-primary animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
