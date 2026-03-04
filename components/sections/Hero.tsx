'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Play, Zap, CheckCircle2 } from 'lucide-react'

const STATS = [
  { value: '14,200+', label: 'Presentations' },
  { value: '3', label: 'AI Layers' },
  { value: '6', label: 'Templates' },
  { value: '<30s', label: 'Generation Time' },
]

const TICKER_ITEMS = [
  'Pitch Decks', 'Sales Proposals', 'Research Reports', 'Product Launches',
  'Company Overviews', 'Investor Decks', 'Marketing Plans', 'Strategy Docs',
]

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [tickerIdx, setTickerIdx] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 500], [0, -80])

  // Rotating headline ticker
  useEffect(() => {
    const id = setInterval(() => setTickerIdx(i => (i + 1) % TICKER_ITEMS.length), 2500)
    return () => clearInterval(id)
  }, [])

  // Mouse parallax for orbs
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 })
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">

      {/* ── BACKGROUND LAYERS ─────────────────────────── */}
      <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0 opacity-20 dark:opacity-30">
          <Image src="/hero-bg.png" alt="" fill className="object-cover object-center" priority />
        </div>
        {/* Gradient mask over image */}
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, transparent 0%, var(--background) 80%)' }}
        />
      </div>

      {/* Parallax Orbs — mouse-reactive */}
      <motion.div
        className="absolute top-24 left-[8%] w-[480px] h-[480px] rounded-full blur-[100px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.35) 0%, transparent 70%)',
          x: mousePos.x * -30,
          y: mousePos.y * -20,
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-48 right-[5%] w-[400px] h-[400px] rounded-full blur-[90px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)',
          x: mousePos.x * 25,
          y: mousePos.y * 15,
        }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute bottom-20 left-[35%] w-[350px] h-[350px] rounded-full blur-[90px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(251,146,60,0.25) 0%, transparent 70%)',
          x: mousePos.x * 20,
          y: mousePos.y * 30,
        }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      {/* Orange accent orb */}
      <motion.div
        className="absolute bottom-32 right-[20%] w-[280px] h-[280px] rounded-full blur-[80px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(244,114,182,0.25) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* ── CONTENT ───────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-12 text-center">

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3.2rem,8vw,6.5rem)] font-bold leading-[1.0] tracking-[-3px] mb-6"
          style={{ color: 'var(--foreground)' }}
        >
          Turn any idea into
          <br />
          <span className="text-gradient-purple">stunning slides</span>
        </motion.h1>

        {/* Rotating subtitle ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-[clamp(1rem,2vw,1.15rem)] max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--muted-foreground)' }}
        >
          Visual uses a triple-layer Gemini AI pipeline to transform a single sentence into a
          polished, export-ready HTML presentation in under 30 seconds.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex items-center justify-center gap-4 flex-wrap mb-14"
        >
          <Link
            href="/dashboard"
            className="group btn-primary flex items-center gap-2.5 px-8 py-4 text-base"
          >
            <Sparkles className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Generate a Presentation</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </Link>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2.5 px-7 py-4 rounded-2xl text-base font-medium transition-all duration-200"
            style={{
              background: 'var(--muted)',
              border: '1px solid var(--border)',
              color: 'var(--foreground)',
            }}
          >
            <motion.div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, var(--pink), var(--purple))' }}
              whileHover={{ scale: 1.1 }}
            >
              <Play className="w-3 h-3 text-white fill-current ml-0.5" />
            </motion.div>
            Watch demo
          </motion.a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex items-center justify-center gap-6 flex-wrap mb-16"
        >
          {[
            'Export as HTML',
            'Instant results',
          ].map(badge => (
            <div key={badge} className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
              <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--pink)' }} />
              {badge}
            </div>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px border rounded-2xl overflow-hidden"
          style={{ borderColor: 'var(--border)', background: 'var(--border)' }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.02 }}
              className="text-center py-5 px-4"
              style={{ background: 'var(--card)' }}
            >
              <div className="font-display text-3xl font-bold mb-1 text-gradient-purple">{stat.value}</div>
              <div className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
