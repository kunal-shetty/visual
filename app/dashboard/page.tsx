'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import {
  Layers, Download, Expand, RefreshCw, Coins,
  Upload, X, Check, Loader2, Sparkles, LayoutTemplate,
  Sun, Moon, ArrowLeft, ChevronDown, Wand2
} from 'lucide-react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { TEMPLATE_LIST } from '@/lib/templates'
import { GenerationState } from '@/lib/presentation-types'

const ACCENT_COLORS = [
  '#8b5cf6', '#3b82f6', '#f59e0b', '#ea580c',
  '#10b981', '#ec4899', '#06b6d4', '#a78bfa',
]

const ANIMATIONS = ['fade', 'slide', 'zoom', 'none'] as const
const DENSITIES  = ['compact', 'balanced', 'spacious'] as const

const initGen: GenerationState = {
  status: 'idle',
  layer1Done: false, layer2Done: false, layer3Done: false,
  tokens: { layer1: 0, layer2: 0, layer3: 0, total: 0 },
  brief: null, slides: null, html: null, error: null,
}

export default function DashboardPage() {
  // Form
  const [prompt, setPrompt]           = useState('')
  const [template, setTemplate]       = useState('violet')
  const [accentColor, setAccentColor] = useState('#8b5cf6')
  const [slideCount, setSlideCount]   = useState(8)
  const [duration, setDuration]       = useState(20)
  const [animation, setAnimation]     = useState<typeof ANIMATIONS[number]>('slide')
  const [density, setDensity]         = useState<typeof DENSITIES[number]>('balanced')
  const [contextImages, setContextImages] = useState<File[]>([])
  const [isDragging, setIsDragging]   = useState(false)

  // Gen state
  const [gen, setGen] = useState<GenerationState>(initGen)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  // Refs
  const explodeRef  = useRef<HTMLDivElement>(null)
  const iframeRef   = useRef<HTMLIFrameElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const abortRef    = useRef<AbortController | null>(null)
  const promptRef   = useRef<HTMLTextAreaElement>(null)

  useEffect(() => { setMounted(true) }, [])

  // Drag-and-drop
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false)
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/')).slice(0, 4)
    setContextImages(prev => [...prev, ...files].slice(0, 4))
  }, [])

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files) return
    const valid = Array.from(files).filter(f => f.type.startsWith('image/')).slice(0, 4)
    setContextImages(prev => [...prev, ...valid].slice(0, 4))
  }, [])

  // Particle explode
  const triggerExplode = useCallback((onDone: () => void) => {
    const portal = explodeRef.current
    if (!portal) { onDone(); return }
    portal.style.display = 'block'
    portal.innerHTML = ''
    const W = window.innerWidth, H = window.innerHeight
    const cx = W / 2, cy = H / 2
    const colors = ['#8b5cf6', '#3b82f6', '#f59e0b', '#ea580c', '#a78bfa', '#fb923c', '#60a5fa']

    for (let i = 0; i < 140; i++) {
      const p = document.createElement('div')
      const sz = Math.random() * 10 + 4
      p.style.cssText = `position:absolute;width:${sz}px;height:${sz}px;border-radius:50%;background:${colors[i % colors.length]};left:${cx}px;top:${cy}px;pointer-events:none;`
      portal.appendChild(p)
      const angle = Math.random() * Math.PI * 2
      const dist  = 120 + Math.random() * 700
      gsap.to(p, { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, opacity: 0, scale: 0, duration: 1 + Math.random() * 0.4, ease: 'power3.out', delay: Math.random() * 0.06 })
    }
    for (let i = 0; i < 24; i++) {
      const b = document.createElement('div')
      const angle = (i / 24) * 360
      const len = 180 + Math.random() * 450
      b.style.cssText = `position:absolute;left:${cx}px;top:${cy}px;width:${len}px;height:2px;transform:rotate(${angle}deg);transform-origin:0 50%;background:linear-gradient(90deg,${colors[i % colors.length]},transparent);pointer-events:none;`
      portal.appendChild(b)
      gsap.to(b, { scaleX: 0, opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.02 })
    }
    const iris = document.createElement('div')
    iris.style.cssText = `position:absolute;inset:0;background:var(--background);pointer-events:none;clip-path:circle(0% at 50% 50%);`
    portal.appendChild(iris)
    gsap.to(iris, {
      clipPath: 'circle(150% at 50% 50%)', duration: 0.7, ease: 'power3.inOut', delay: 0.1,
      onComplete: () => setTimeout(() => {
        gsap.to(iris, { opacity: 0, duration: 0.25, onComplete: () => { portal.style.display = 'none'; portal.innerHTML = ''; onDone() } })
      }, 60)
    })
  }, [])

  // Main generate
  const generate = useCallback(async () => {
    if (!prompt.trim() || gen.status !== 'idle') return
    triggerExplode(async () => {
      setGen({ ...initGen, status: 'layer1' })
      abortRef.current = new AbortController()
      try {
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: abortRef.current.signal,
          body: JSON.stringify({ prompt, template, accentColor, slideCount, durationPerSlide: duration, animationStyle: animation, layoutDensity: density }),
        })
        const reader = res.body!.getReader()
        const decoder = new TextDecoder()
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const lines = decoder.decode(value).split('\n').filter(l => l.startsWith('data: '))
          for (const line of lines) {
            try {
              const data = JSON.parse(line.slice(6))
              if (data.type === 'layer') {
                if (data.status === 'done') {
                  setGen(prev => ({
                    ...prev,
                    status: data.layer < 3 ? `layer${data.layer + 1}` as any : 'layer3',
                    layer1Done: data.layer >= 1, layer2Done: data.layer >= 2, layer3Done: data.layer >= 3,
                    brief: data.brief || prev.brief, slides: data.slides || prev.slides,
                    tokens: { ...prev.tokens, [`layer${data.layer}`]: data.tokens, total: prev.tokens.total + (data.tokens || 0) },
                  }))
                }
              } else if (data.type === 'done') {
                setGen(prev => ({ ...prev, status: 'done', html: data.html, brief: data.brief, slides: data.slides, tokens: { ...prev.tokens, total: data.totalTokens } }))
              } else if (data.type === 'error') {
                setGen(prev => ({ ...prev, status: 'error', error: data.message }))
              }
            } catch {}
          }
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') setGen(prev => ({ ...prev, status: 'error', error: err.message }))
      }
    })
  }, [prompt, template, accentColor, slideCount, duration, animation, density, gen.status, triggerExplode])

  const isGenerating = ['layer1', 'layer2', 'layer3'].includes(gen.status)

  const PIPELINE_STEPS = [
    { key: 'layer1', num: '01', label: 'Enhancer',  desc: 'Structures idea' },
    { key: 'layer2', num: '02', label: 'Architect',  desc: 'Designs slides' },
    { key: 'layer3', num: '03', label: 'Renderer',  desc: 'Builds HTML' },
  ]

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: 'var(--background)' }}>

      {/* Explode portal */}
      <div ref={explodeRef} id="explode-portal" style={{ display: 'none' }} />

      {/* ── TOP BAR ─────────────────────────────────── */}
      <header className="flex-shrink-0 h-14 nav-blur flex items-center justify-between px-5 z-40">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" style={{ color: 'var(--muted-foreground)' }} />
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display text-base font-semibold" style={{ color: 'var(--foreground)' }}>
              Visual<span className="text-gradient-purple">.ai</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {/* Token counter */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${isGenerating ? 'token-active' : ''}`}
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: 'var(--yellow)' }}
          >
            <Coins className="w-3 h-3" />
            <span>{gen.tokens.total.toLocaleString()} tokens</span>
          </div>

          {/* Theme toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-8 h-8 rounded-xl flex items-center justify-center transition-all"
              style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
            >
              <AnimatePresence mode="wait">
                {theme === 'dark'
                  ? <motion.div key="s" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><Sun className="w-4 h-4" style={{ color: 'var(--yellow)' }} /></motion.div>
                  : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Moon className="w-4 h-4" style={{ color: 'var(--purple)' }} /></motion.div>
                }
              </AnimatePresence>
            </button>
          )}
        </div>
      </header>

      {/* ── MAIN LAYOUT ─────────────────────────────── */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* ── SIDEBAR ─────────────────────────────────── */}
        <aside
          className="w-80 lg:w-96 flex-shrink-0 overflow-y-auto slides-scroll flex flex-col"
          style={{ background: 'var(--card)', borderRight: '1px solid var(--border)' }}
        >

          {/* Prompt */}
          <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <label className="block text-[10px] font-mono uppercase tracking-[3px] mb-2.5" style={{ color: 'var(--muted-foreground)' }}>
              Your Prompt
            </label>
            <div className="relative">
              <textarea
                ref={promptRef}
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) generate() }}
                placeholder={'Describe your presentation...\n\ne.g. "A 10-slide pitch deck for a B2B SaaS startup focused on AI productivity tools, targeting enterprise CTOs."'}
                rows={6}
                className="w-full rounded-xl text-sm p-3.5 resize-none outline-none leading-relaxed transition-all duration-200 placeholder:opacity-40 font-sans"
                style={{
                  background: 'var(--background)',
                  border: '1px solid var(--border)',
                  color: 'var(--foreground)',
                  caretColor: 'var(--purple)',
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--purple)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
              <div className="absolute bottom-2.5 right-3 text-[10px] font-mono" style={{ color: 'var(--muted-foreground)' }}>
                {prompt.length > 0 && `${prompt.length} chars · ⌘↵ to generate`}
              </div>
            </div>
          </div>

          {/* Context images */}
          <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <label className="block text-[10px] font-mono uppercase tracking-[3px] mb-2.5" style={{ color: 'var(--muted-foreground)' }}>
              Context Images <span className="normal-case lowercase tracking-normal ml-1" style={{ opacity: 0.5 }}>(optional · max 4)</span>
            </label>
            <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handleFileSelect(e.target.files)} />
            {contextImages.length < 4 && (
              <button
                onClick={() => fileInputRef.current?.click()}
                onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`upload-zone w-full p-4 text-center group ${isDragging ? 'dragging' : ''}`}
              >
                <Upload className="w-5 h-5 mx-auto mb-2 transition-colors" style={{ color: isDragging ? 'var(--purple)' : 'var(--muted-foreground)' }} />
                <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  {isDragging ? 'Drop to upload!' : 'Drag & drop or click to upload'}
                </div>
              </button>
            )}
            {contextImages.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {contextImages.map((file, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative rounded-xl overflow-hidden aspect-video"
                    style={{ border: '1px solid var(--border)', background: 'var(--muted)' }}
                  >
                    <img src={URL.createObjectURL(file)} alt={file.name} className="w-full h-full object-cover" />
                    <button
                      onClick={() => setContextImages(prev => prev.filter((_, j) => j !== i))}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center transition-colors"
                      style={{ background: 'rgba(0,0,0,0.6)' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.8)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.6)')}
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Template picker */}
          <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <label className="block text-[10px] font-mono uppercase tracking-[3px] mb-2.5" style={{ color: 'var(--muted-foreground)' }}>Template</label>
            <div className="grid grid-cols-3 gap-2">
              {TEMPLATE_LIST.map(t => (
                <motion.button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-xl overflow-hidden transition-all"
                  style={{
                    border: `2px solid ${template === t.id ? 'var(--purple)' : 'var(--border)'}`,
                    boxShadow: template === t.id ? '0 0 14px rgba(139,92,246,0.35)' : 'none',
                  }}
                >
                  <div className="h-12 flex flex-col justify-end p-2" style={{ background: t.gradient }}>
                    <div className="h-1 rounded-full w-8" style={{ background: t.accent }} />
                    <div className="h-0.5 rounded-full w-5 mt-1" style={{ background: t.accent + '70' }} />
                  </div>
                  <div className="py-1.5 px-2 text-[10px] text-left" style={{ background: 'var(--muted)', color: 'var(--foreground)' }}>
                    {t.name}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Accent colors */}
          <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <label className="block text-[10px] font-mono uppercase tracking-[3px] mb-2.5" style={{ color: 'var(--muted-foreground)' }}>Accent Color</label>
            <div className="flex gap-2 flex-wrap">
              {ACCENT_COLORS.map(c => (
                <motion.button
                  key={c}
                  onClick={() => setAccentColor(c)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-7 h-7 rounded-full transition-all"
                  style={{
                    background: c,
                    ring: accentColor === c ? `3px solid white` : 'none',
                    outline: accentColor === c ? `2px solid ${c}` : 'none',
                    outlineOffset: '2px',
                    boxShadow: accentColor === c ? `0 0 12px ${c}80` : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Settings grid */}
          <div className="p-4 grid grid-cols-2 gap-3" style={{ borderBottom: '1px solid var(--border)' }}>
            {[
              { label: 'Slides', value: slideCount, onChange: (v: string) => setSlideCount(+v), options: [5, 8, 10, 12, 15].map(n => ({ value: n, label: `${n} slides` })) },
              { label: 'Duration', value: duration, onChange: (v: string) => setDuration(+v), options: [{ value: 0, label: 'Manual' }, { value: 10, label: '10s' }, { value: 20, label: '20s' }, { value: 30, label: '30s' }] },
              { label: 'Animation', value: animation, onChange: (v: string) => setAnimation(v as any), options: ANIMATIONS.map(a => ({ value: a, label: a.charAt(0).toUpperCase() + a.slice(1) })) },
              { label: 'Layout', value: density, onChange: (v: string) => setDensity(v as any), options: DENSITIES.map(d => ({ value: d, label: d.charAt(0).toUpperCase() + d.slice(1) })) },
            ].map(({ label, value, onChange, options }) => (
              <div key={label}>
                <label className="block text-[10px] font-mono uppercase tracking-[2px] mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{label}</label>
                <div className="relative">
                  <select
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    className="w-full rounded-lg text-sm px-3 py-2 pr-8 outline-none cursor-pointer appearance-none transition-all"
                    style={{ background: 'var(--background)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                    onFocus={e => (e.target.style.borderColor = 'var(--purple)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                  >
                    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: 'var(--muted-foreground)' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Generate button */}
          <div className="p-4 mt-auto">
            <motion.button
              onClick={generate}
              disabled={isGenerating || !prompt.trim()}
              whileHover={!isGenerating && prompt.trim() ? { scale: 1.02, y: -2 } : {}}
              whileTap={!isGenerating && prompt.trim() ? { scale: 0.98 } : {}}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-semibold text-sm text-white relative overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)', boxShadow: !isGenerating && prompt.trim() ? '0 8px 24px rgba(124,58,237,0.4)' : 'none' }}
            >
              {/* Shimmer overlay */}
              {!isGenerating && prompt.trim() && (
                <div
                  className="absolute inset-0 -translate-x-full animate-[shimmer-slide_2s_ease-in-out_infinite]"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }}
                />
              )}
              {isGenerating ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
              ) : (
                <><Wand2 className="w-4 h-4" /> Generate Presentation</>
              )}
            </motion.button>

            {gen.status === 'error' && gen.error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-xs mt-2 text-center"
              >
                {gen.error}
              </motion.p>
            )}
            <p className="text-center text-[10px] mt-2 font-mono" style={{ color: 'var(--muted-foreground)' }}>⌘↵ to generate</p>
          </div>
        </aside>

        {/* ── MAIN CONTENT ─────────────────────────── */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">

          {/* Pipeline Steps */}
          <div
            className="flex-shrink-0 px-5 py-3 flex items-center gap-2"
            style={{ borderBottom: '1px solid var(--border)', background: 'var(--background)' }}
          >
            {PIPELINE_STEPS.map((step, i) => {
              const isDone   = gen[`${step.key}Done` as keyof GenerationState] as boolean
              const isActive = gen.status === step.key
              return (
                <div key={step.num} className="flex items-center">
                  <div className={`flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all ${isActive ? 'pipeline-step-active' : isDone ? 'pipeline-step-done' : ''}`}
                    style={{ background: isActive ? 'rgba(139,92,246,0.08)' : isDone ? 'rgba(16,185,129,0.06)' : 'transparent' }}
                  >
                    <div
                      className="step-icon w-8 h-8 rounded-full border flex items-center justify-center text-xs font-mono transition-all"
                      style={{
                        borderColor: isDone ? '#10b981' : isActive ? 'var(--purple)' : 'var(--border)',
                        background:  isDone ? 'rgba(16,185,129,0.12)' : isActive ? 'rgba(139,92,246,0.12)' : 'transparent',
                        color:       isDone ? '#10b981' : isActive ? 'var(--purple)' : 'var(--muted-foreground)',
                      }}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : isActive ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : step.num}
                    </div>
                    <div className="hidden md:block">
                      <div className="text-xs font-medium" style={{ color: isDone ? '#10b981' : isActive ? 'var(--purple)' : 'var(--muted-foreground)' }}>
                        {step.label}
                      </div>
                      <div className="text-[10px]" style={{ color: 'var(--muted-foreground)', opacity: 0.6 }}>{step.desc}</div>
                    </div>
                  </div>
                  {i < 2 && (
                    <div className="w-10 h-px mx-1 transition-all" style={{ background: isDone ? '#10b98150' : 'var(--border)' }} />
                  )}
                </div>
              )
            })}
            {gen.tokens.total > 0 && (
              <div className="ml-auto text-[10px] font-mono" style={{ color: 'var(--muted-foreground)' }}>
                L1:{gen.tokens.layer1} · L2:{gen.tokens.layer2} · L3:{gen.tokens.layer3}
              </div>
            )}
          </div>

          {/* Preview Area */}
          <div
            className="flex-1 overflow-auto flex items-center justify-center p-6"
            style={{ background: 'var(--muted)' }}
          >
            <AnimatePresence mode="wait">

              {/* IDLE */}
              {gen.status === 'idle' && (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center max-w-sm">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
                  >
                    <LayoutTemplate className="w-9 h-9" style={{ color: 'var(--purple)' }} />
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>Ready to create</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                    Enter a prompt on the left — describe your topic, audience, or paste an outline. Then click Generate.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-2 text-xs">
                    {[
                      'A pitch deck for a Fintech startup',
                      'Q3 OKR review for the engineering team',
                      'Intro to machine learning for beginners',
                      'Product launch: AI writing assistant',
                    ].map(s => (
                      <motion.button
                        key={s}
                        whileHover={{ scale: 1.02, y: -1 }}
                        onClick={() => setPrompt(s)}
                        className="text-left p-3 rounded-xl text-xs transition-all"
                        style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                      >
                        "{s}"
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* GENERATING */}
              {isGenerating && (
                <motion.div key="gen" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: 'rgba(139,92,246,0.15)', animation: 'spin-slow 4s linear infinite' }}
                    />
                    <div
                      className="absolute inset-2 rounded-full border-2 border-t-[var(--purple)] border-transparent animate-spin"
                    />
                    <div
                      className="absolute inset-4 rounded-full border-2 border-b-[var(--yellow)] border-transparent"
                      style={{ animation: 'spin 1.5s linear infinite reverse' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-7 h-7" style={{ color: 'var(--purple)' }} />
                    </div>
                  </div>
                  <div className="shimmer-text text-lg font-semibold mb-2">
                    {gen.status === 'layer1' ? 'Enhancing your prompt...' :
                     gen.status === 'layer2' ? 'Architecting slides...' :
                     'Rendering presentation...'}
                  </div>
                  <div className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
                    {gen.tokens.total.toLocaleString()} tokens so far
                  </div>
                  {gen.brief && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 px-5 py-3 rounded-xl text-sm"
                      style={{ background: 'var(--card)', border: '1px solid var(--border)', maxWidth: 340 }}
                    >
                      <div className="font-semibold mb-1" style={{ color: 'var(--foreground)' }}>{gen.brief.title}</div>
                      <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{gen.brief.subtitle}</div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* DONE */}
              {gen.status === 'done' && gen.html && (
                <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-4xl">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3 px-1">
                    <div>
                      <div className="font-display text-base font-bold" style={{ color: 'var(--foreground)' }}>{gen.brief?.title}</div>
                      <div className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>
                        {gen.slides?.length} slides · {gen.tokens.total.toLocaleString()} tokens
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setGen({ ...initGen })}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all"
                        style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)', background: 'var(--card)' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.color = 'var(--foreground)' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted-foreground)' }}
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        onClick={() => { const w = window.open('', '_blank'); w?.document.write(gen.html!); w?.document.close() }}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all"
                        style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)', background: 'var(--card)' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--blue)'; e.currentTarget.style.color = 'var(--foreground)' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted-foreground)' }}
                      >
                        <Expand className="w-3.5 h-3.5" /> Fullscreen
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          const blob = new Blob([gen.html!], { type: 'text/html' })
                          const a = document.createElement('a')
                          a.href = URL.createObjectURL(blob)
                          a.download = `${gen.brief?.title || 'presentation'}.html`
                          a.click()
                        }}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs text-white font-semibold"
                        style={{ background: 'linear-gradient(135deg, var(--purple), var(--blue))', boxShadow: '0 4px 16px rgba(124,58,237,0.35)' }}
                      >
                        <Download className="w-3.5 h-3.5" /> Download HTML
                      </motion.button>
                    </div>
                  </div>

                  {/* iframe browser */}
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{ border: '1px solid var(--border)', boxShadow: '0 30px 80px rgba(124,58,237,0.15), 0 10px 30px rgba(0,0,0,0.2)' }}
                  >
                    <div className="flex items-center gap-1.5 px-4 py-2.5" style={{ background: 'var(--card)', borderBottom: '1px solid var(--border)' }}>
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                      <div className="flex-1 mx-3 h-5 rounded flex items-center px-3" style={{ background: 'var(--muted)' }}>
                        <span className="text-[10px] font-mono" style={{ color: 'var(--muted-foreground)' }}>visual.ai/preview</span>
                      </div>
                    </div>
                    <iframe
                      ref={iframeRef}
                      srcDoc={gen.html}
                      className="w-full"
                      style={{ height: '520px', border: 'none', display: 'block' }}
                      title="Presentation Preview"
                    />
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
