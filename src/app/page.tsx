'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sparkles, Zap, Layers, ArrowRight, Play } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { ScreenTransition } from '@/components/ui/ScreenTransition'
import { useRouter } from 'next/navigation'
import FloatingElements from '@/components/ui/FloatingElements'
import ParticlesBackground from '@/components/ui/ParticlesBackground'
import ShimmerText from '@/components/ui/ShimmerText'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const features = [
  { icon: Sparkles, title: 'AI-Powered', desc: 'Describe your topic and watch slides appear instantly with intelligent content.' },
  { icon: Zap, title: 'Instant Generation', desc: 'From prompt to presentation in under 30 seconds. No waiting, no friction.' },
  { icon: Layers, title: '4 Templates', desc: 'Minimal, Corporate, Gradient, and Glass — each a distinct visual personality.' },
]

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } } }

export default function HomePage() {
  const orbRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const [transition, setTransition] = useState(false)
  const router = useRouter()


  useEffect(() => {
    if (!orbRef.current) return
    gsap.to(orbRef.current, { rotation: 360, duration: 20, repeat: -1, ease: 'none' })
    gsap.to('.hero-orb-1', { scale: 1.2, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.hero-orb-2', { scale: 0.8, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 })
  }, [])

  return (
  <div className="relative min-h-screen overflow-hidden" style={{ background: 'var(--c-bg)' }}>

    {/* 🌌 BACKGROUND: PARTICLES */}
    <div className="absolute inset-0 z-0">
      <ParticlesBackground />
    </div>

    {/* ✨ ORBS / GLOW LAYER */}
    <div ref={orbRef} className="absolute inset-0 z-[2] pointer-events-none">
      <div
        className="hero-orb-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'var(--c-primary)' }}
      />
      <div
        className="hero-orb-2 absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: 'var(--c-secondary)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: 'var(--c-blue)' }}
      />
    </div>

    {/* 💎 MAIN CONTENT */}
    <div className="absolute inset-0 z-10">

      <section className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              background: 'var(--c-surface-2)',
              border: '1px solid var(--c-border)',
              color: 'var(--c-primary)'
            }}
          >
            <Sparkles size={14} />
            AI-Powered Presentations
          </motion.div>

          {/* Heading */}
          <motion.h1
  variants={fadeUp}
  className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6"
>
  <span className="block text-[var(--c-text-1)]">
    Turn Ideas Into
  </span>

  <div className="block mt-2">
<ShimmerText
  text="Stunning Slides"
  className="text-6xl md:text-8xl font-black"
/>
  </div>
</motion.h1>
          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'var(--c-text-2)' }}
          >
            Describe your topic. Choose your template. Let AI craft stunning,
            animated presentations in seconds — not hours.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => setTransition(true)}
              className="group flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all hover:scale-105 gradient-primary"
              style={{ boxShadow: '0 8px 32px rgba(123,47,255,0.35)' }}
            >
              Start for free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
              style={{
                border: '2px solid var(--c-border)',
                color: 'var(--c-text-2)',
                background: 'var(--c-surface)'
              }}
            >
              <Play size={18} />
              Watch demo
            </button>
          </motion.div>

          {/* TRANSITION */}
          <ScreenTransition
            active={transition}
            onComplete={() => router.push('/auth?mode=signup')}
          />
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className="py-8 px-6 text-center text-sm"
        style={{
          color: 'var(--c-text-3)',
          borderTop: '1px solid var(--c-border)'
        }}
      >
        © 2026 Visual AI · Built with ✦ and purpose
      </footer>
    </div>
  </div>
)
}
