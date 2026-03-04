'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import {
  Sparkles, Layout, Palette, Download, Zap, Shield,
  Brain, ImageIcon, Clock, Share2
} from 'lucide-react'

const FEATURES = [
  {
    icon: Brain,
    title: 'Gemini-Powered Pipeline',
    desc: 'Three consecutive AI calls craft your narrative, architect each slide, and render pixel-perfect HTML — all in under 30 seconds.',
    gradient: 'from-pink-500/20 to-purple-500/10',
    border: 'rgba(236,72,153,0.2)',
    iconColor: '#ec4899',
    tag: 'Core AI',
  },
  {
    icon: Layout,
    title: '8 Slide Types',
    desc: 'Cover, section, content, stats, quote, timeline, grid, and closing slides — automatically chosen and mixed for maximum visual impact.',
    gradient: 'from-purple-500/20 to-pink-500/10',
    border: 'rgba(168,85,247,0.2)',
    iconColor: '#a855f7',
    tag: 'Design',
  },
  {
    icon: Palette,
    title: '6 Premium Templates',
    desc: 'Corporate, Violet, Editorial, Amber, Minimal, and Carbon. Each with its own typography, color system, and layout personality.',
    gradient: 'from-orange-500/20 to-pink-500/10',
    border: 'rgba(251,146,60,0.2)',
    iconColor: '#fb923c',
    tag: 'Templates',
  },
  {
    icon: ImageIcon,
    title: 'Context Image Upload',
    desc: 'Drop in your diagrams, screenshots, or sketches. Gemini weaves them seamlessly into the slide layout for maximum context.',
    gradient: 'from-purple-500/20 to-orange-500/10',
    border: 'rgba(168,85,247,0.2)',
    iconColor: '#c084fc',
    tag: 'Upload',
  },
  {
    icon: Download,
    title: 'Export as HTML',
    desc: 'Download a fully self-contained HTML file — no dependencies, no internet needed. Present anywhere, on any device, forever.',
    gradient: 'from-pink-500/20 to-orange-500/10',
    border: 'rgba(236,72,153,0.2)',
    iconColor: '#f472b6',
    tag: 'Export',
  },
  {
    icon: Clock,
    title: 'Lightning Fast',
    desc: 'SSE streaming means you see progress in real-time. No spinning wheels, no waiting — watch each AI layer complete live.',
    gradient: 'from-purple-500/20 to-pink-500/10',
    border: 'rgba(168,85,247,0.2)',
    iconColor: '#d8b4fe',
    tag: 'Speed',
  },
  {
    icon: Zap,
    title: 'Accent & Animation',
    desc: 'Choose from 8 accent colors and 4 animation styles. Fade, slide, zoom, or instant — every presentation feels intentional.',
    gradient: 'from-orange-500/20 to-pink-500/10',
    border: 'rgba(251,146,60,0.2)',
    iconColor: '#fdba74',
    tag: 'Customize',
  },
  {
    icon: Share2,
    title: 'Speaker Notes',
    desc: "Every AI-generated slide comes with speaker notes. Press 'N' during your presentation to reveal them invisibly to your audience.",
    gradient: 'from-pink-500/20 to-purple-500/10',
    border: 'rgba(236,72,153,0.2)',
    iconColor: '#f87171',
    tag: 'Present',
  },
]

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" className="py-32 relative overflow-hidden">

      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 badge-pink px-4 py-1.5 text-xs font-mono tracking-widest uppercase mb-6">
            <Sparkles className="w-3 h-3" />
            Everything you need
          </div>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight mb-4" style={{ color: 'var(--foreground)' }}>
            Built for impact,<br />
            <span className="text-gradient-full">designed with love</span>
          </h2>
          <p className="max-w-xl mx-auto text-lg leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            Every feature was obsessed over so your presentations feel crafted, not generated.
          </p>
        </motion.div>

        {/* AI Pipeline Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden mb-16 max-w-3xl mx-auto"
          style={{ border: '1px solid var(--border)' }}
        >
          <Image
            src="/ai-pipeline.png"
            alt="3-Layer AI Pipeline visualization"
            width={900}
            height={400}
            className="w-full object-cover"
          />
          <div className="absolute inset-0 flex items-end p-6"
            style={{ background: 'linear-gradient(to top, var(--background) 0%, transparent 60%)' }}>
            <div>
              <div className="text-xs font-mono mb-1" style={{ color: 'var(--muted-foreground)' }}>The 3-Layer Gemini Pipeline</div>
              <div className="font-display text-xl font-bold text-gradient-purple">Enhancer → Architect → Renderer</div>
            </div>
          </div>
        </motion.div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative rounded-2xl p-5 card-surface cursor-default select-none"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                {/* Hover glow bg */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-400`}
                />
                <div className="relative z-10">
                  {/* Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${feat.iconColor}15`, border: `1px solid ${feat.iconColor}25` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: feat.iconColor }} />
                    </div>
                    <span
                      className="text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-full uppercase"
                      style={{ background: `${feat.iconColor}12`, color: feat.iconColor, border: `1px solid ${feat.iconColor}20` }}
                    >
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2 text-sm group-hover:text-gradient-purple transition-all"
                    style={{ color: 'var(--foreground)' }}>
                    {feat.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                    {feat.desc}
                  </p>
                </div>

                {/* Micro-interaction: corner accent */}
                <div
                  className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at top right, ${feat.iconColor}20, transparent)`,
                    borderRadius: '0 1rem 0 0',
                  }}
                />
              </motion.div>
            )
          })}
        </div>

        {/* Slides showcase image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 relative rounded-3xl overflow-hidden"
          style={{ border: '1px solid var(--border)' }}
        >
          <Image
            src="/slides-showcase.png"
            alt="Beautiful AI-generated presentation slides"
            width={1200}
            height={500}
            className="w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.3)' }}>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 badge-purple px-5 py-2.5 mb-4 text-sm font-semibold">
                <Sparkles className="w-4 h-4" />
                6 premium templates ready to use
              </div>
              <p className="text-white/80 text-sm max-w-md">Every template is a complete design system — fonts, colors, layouts, animations.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
