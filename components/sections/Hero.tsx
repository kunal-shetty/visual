'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import dynamic from 'next/dynamic'
import GlowOrb from '@/components/ui/GlowOrb'
import { ArrowRight, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80])

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <motion.section
      style={{ y: heroY }}
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-12 px-4 overflow-hidden"
    >
      {/* ── GRID BACKGROUND ───────────────────────── */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fafafa 1px, transparent 1px), linear-gradient(90deg, #fafafa 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── GLOW ORBS ─────────────────────────────── */}
      <GlowOrb className="w-[600px] h-[600px] -top-40 -left-40 bg-[#00d9ff]/10 z-0" />
      <GlowOrb className="w-[500px] h-[500px] top-1/3 right-0 bg-[#c644ff]/10 z-0" />
      <GlowOrb className="w-[400px] h-[400px] bottom-0 left-1/3 bg-[#00ff88]/6 z-0" />


      {/* ── HERO CONTENT ──────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00d9ff]/30 bg-[#00d9ff]/5 backdrop-blur-sm">
          <Zap className="w-4 h-4 text-[#00d9ff]" />
          <span className="text-sm text-[#00d9ff] font-medium">
            Powered by Google Gemini · Generate in 60s
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
          <span className="text-[#fafafa]">Create stunning</span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00d9ff] via-[#c644ff] to-[#00ff88]">
            presentations with AI
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-xl text-[#999] max-w-2xl mx-auto leading-relaxed">
          Transform your ideas into beautiful, professional presentations automatically.
          Our 5-stage Gemini pipeline handles content, images, and animations.
        </p>

        {/* CTA */}
        <Link
          href="/dashboard/new"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[#0a0a0a] bg-gradient-to-r from-[#00d9ff] to-[#c644ff]"
        >
          Create Your First Presentation <ArrowRight size={18} />
        </Link>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-[#00d9ff] opacity-70" />
        </div>
      </motion.div>
    </motion.section>
  )
}