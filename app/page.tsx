'use client'

import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ChevronRight,
  Sparkles,
  Zap,
  Image as ImageIcon,
  BarChart3,
  Brain,
  Layers,
  Download,
  ArrowRight,
  Play,
  Check,
  Star,
} from 'lucide-react'

import Spline from '@splinetool/react-spline/next'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// ── Animation Variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'backOut' } },
}

// ── Reusable Components ───────────────────────────────────────────────────────
function GlowOrb({ className }: { className: string }) {
  return <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} />
}

function MagneticButton({ children, className, href, onClick, style }: {
  children: React.ReactNode
  className?: string
  href?: string
  onClick?: () => void
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(ref.current, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: 'power2.out' })
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
  }

  const content = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  )

  if (href) return <Link href={href}>{content}</Link>
  return content
}

// ── Feature Card ──────────────────────────────────────────────────────────────
const features = [
  { icon: Brain, title: 'Multi-Stage AI Pipeline', desc: '5-stage system: prompt enhancement, content generation, image planning, UI composition, and quality review.', color: 'from-[#00d9ff]/20 to-[#00d9ff]/5' },
  { icon: ImageIcon, title: 'AI Image Generation', desc: 'Automatically generates relevant, high-quality images for each slide with perfect placement and styling.', color: 'from-[#c644ff]/20 to-[#c644ff]/5' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Generate complete presentations in under 60 seconds with optimized streaming and progressive rendering.', color: 'from-[#ffd700]/20 to-[#ffd700]/5' },
  { icon: BarChart3, title: 'Smart Animations', desc: 'Automatic animations, smooth transitions, and interactive elements that engage your audience.', color: 'from-[#00ff88]/20 to-[#00ff88]/5' },
  { icon: Layers, title: 'Multiple Themes', desc: 'Professional dark, light, minimal, and corporate themes. Full colour customisation for your brand.', color: 'from-[#ff6b6b]/20 to-[#ff6b6b]/5' },
  { icon: Download, title: 'Easy Export', desc: 'Download as self-contained HTML that works anywhere — no dependencies, offline-ready, shareable.', color: 'from-[#00d9ff]/20 to-[#00d9ff]/5' },
]

const steps = [
  { n: '01', title: 'Describe Your Topic', desc: 'Type your topic or paste an outline. Our AI understands context, audience and purpose.', icon: Sparkles },
  { n: '02', title: 'Choose Your Style', desc: 'Select audience type, tone, theme and presentation duration to personalise the output.', icon: Layers },
  { n: '03', title: 'AI Pipeline Runs', desc: 'Five specialised Gemini agents enhance, generate slides, plan images, compose UI and review quality.', icon: Brain },
  { n: '04', title: 'Review & Export', desc: 'Preview your polished presentation, then download as HTML, PDF or share a live link.', icon: Download },
]

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    features: ['5 presentations/month', 'Basic themes', 'HTML export', 'Community support'],
    missing: ['PDF & PowerPoint export', 'Priority generation'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/mo',
    features: ['Unlimited presentations', 'All themes + custom colors', 'PDF & PowerPoint export', 'Priority support', 'Priority generation', 'Advanced animations'],
    missing: [],
    cta: 'Upgrade Now',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: ['White-label solution', 'API access', 'Custom integration', 'Dedicated support', 'SLA guarantee', 'On-premise option'],
    missing: [],
    cta: 'Contact Sales',
    highlight: false,
  },
]

// ── Main Component ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [splineLoaded, setSplineLoaded] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // GSAP ScrollTrigger animations
  useEffect(() => {
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      // Feature cards stagger reveal
      gsap.fromTo(
        '.feature-card',
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )

      // Steps timeline animation
      gsap.fromTo(
        '.step-item',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )

      // Progress line animation inside steps
      gsap.fromTo(
        '.step-line',
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa] overflow-x-hidden">

      {/* ── Cursor Glow ─────────────────────────────────── */}
      <div
        className="fixed w-80 h-80 rounded-full pointer-events-none z-0 transition-none"
        style={{
          left: mousePosition.x - 160,
          top: mousePosition.y - 160,
          background: 'radial-gradient(circle, rgba(0,217,255,0.06) 0%, transparent 70%)',
        }}
      />

      {/* ── Navbar ──────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 w-full z-50 border-b border-white/5 backdrop-blur-xl bg-[#0a0a0a]/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.4 }}
              className="w-8 h-8 rounded-lg bg-[#00d9ff] flex items-center justify-center"
            >
              <Sparkles className="w-4 h-4 text-[#0a0a0a]" />
            </motion.div>
            <span className="font-bold text-lg">PresentAI</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {['Features', 'How it works', 'Pricing'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className="text-sm text-[#999] hover:text-[#00d9ff] transition-colors relative"
                whileHover={{ y: -1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth/signin" className="text-sm text-[#999] hover:text-[#fafafa] transition-colors hidden sm:block">
              Sign In
            </Link>
            <MagneticButton
              href="/dashboard/new"
              className="px-5 py-2 rounded-full bg-[#00d9ff] text-[#0a0a0a] text-sm font-semibold hover:bg-[#00d9ff]/90 transition-colors cursor-pointer"
            >
              Get Started
            </MagneticButton>
          </div>
        </div>
      </motion.nav>

      {/* ── Hero Section ────────────────────────────────── */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-12 px-4 overflow-hidden"
      >
        {/* Background orbs */}
        <GlowOrb className="w-[600px] h-[600px] -top-40 -left-40 bg-[#00d9ff]/8" />
        <GlowOrb className="w-[500px] h-[500px] top-1/3 right-0 bg-[#c644ff]/8" />
        <GlowOrb className="w-[400px] h-[400px] bottom-0 left-1/3 bg-[#00ff88]/5" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fafafa 1px, transparent 1px), linear-gradient(90deg, #fafafa 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Spline 3D Scene */}
        <div className="absolute inset-0 flex items-center justify-center opacity-70">
          <div className="w-full h-full max-w-4xl mx-auto">
            <Spline
              scene="https://prod.spline.design/nWWESwFmV-nALkAg/scene.splinecode"
              onLoad={() => setSplineLoaded(true)}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} custom={0}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00d9ff]/30 bg-[#00d9ff]/5 backdrop-blur-sm cursor-default"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <Zap className="w-4 h-4 text-[#00d9ff]" />
                </motion.div>
                <span className="text-sm text-[#00d9ff] font-medium">Powered by Google Gemini · Generate in 60s</span>
              </motion.div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]"
            >
              <span className="text-[#fafafa]">Create stunning</span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #00d9ff 0%, #c644ff 50%, #00ff88 100%)' }}
              >
                presentations with AI
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-base sm:text-xl text-[#999] max-w-2xl mx-auto leading-relaxed"
            >
              Transform your ideas into beautiful, professional presentations automatically.
              Our 5-stage Gemini pipeline handles content, images, and animations.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/dashboard/new"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[#0a0a0a] transition-all duration-300 relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #00d9ff, #c644ff)' }}
                >
                  <span className="relative z-10">Create Your First Presentation</span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                  {/* shimmer */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 text-[#fafafa]/80 hover:border-[#00d9ff]/40 hover:text-[#fafafa] transition-all duration-300 backdrop-blur-sm font-medium"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Demo
                </a>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="grid grid-cols-3 gap-8 pt-12 mt-4 border-t border-white/5"
            >
              {[
                { val: '60s', label: 'Average generation' },
                { val: '100%', label: 'AI-generated content' },
                { val: '∞', label: 'Unlimited ideas' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -4 }}
                  className="text-center"
                  custom={i}
                >
                  <div className="text-3xl sm:text-4xl font-black bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #00d9ff, #c644ff)' }}>
                    {s.val}
                  </div>
                  <div className="text-xs sm:text-sm text-[#666] mt-1">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
            <div className="w-1 h-3 rounded-full bg-[#00d9ff] opacity-70" />
          </div>
        </motion.div>
      </motion.section>

      {/* ── Features Section ─────────────────────────────── */}
      <section id="features" className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <GlowOrb className="w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00d9ff]/4" />

        <div ref={featuresRef} className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-xs font-bold tracking-widest text-[#00d9ff] uppercase">Capabilities</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4">Powerful features</h2>
            <p className="text-[#666] max-w-xl mx-auto">Everything you need to create world-class presentations, powered by the latest AI models.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="feature-card group p-7 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#00d9ff]/20 transition-all duration-500 relative overflow-hidden cursor-default"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* gradient bg on hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${f.color}`} />

                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-white/10 transition-colors duration-300"
                  >
                    <f.icon className="w-6 h-6 text-[#00d9ff]" />
                  </motion.div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-[#00d9ff] transition-colors duration-300">{f.title}</h3>
                  <p className="text-sm text-[#777] leading-relaxed group-hover:text-[#999] transition-colors duration-300">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────── */}
      <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative">
        <GlowOrb className="w-[600px] h-[600px] -right-40 top-0 bg-[#c644ff]/6" />

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-xs font-bold tracking-widest text-[#c644ff] uppercase">Process</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4">How it works</h2>
            <p className="text-[#666] max-w-xl mx-auto">Four simple steps from idea to professional presentation.</p>
          </motion.div>

          <div ref={stepsRef} className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-[27px] top-12 bottom-12 w-px bg-white/5 hidden sm:block" />

            <div className="space-y-10">
              {steps.map((s, i) => (
                <div key={s.n} className="step-item flex gap-6 items-start">
                  {/* Number badge */}
                  <div className="relative flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-14 h-14 rounded-2xl border border-[#00d9ff]/30 bg-[#00d9ff]/5 flex items-center justify-center font-black text-[#00d9ff] text-sm backdrop-blur-sm"
                    >
                      {s.n}
                    </motion.div>
                    {i < steps.length - 1 && (
                      <div className="step-line absolute left-1/2 top-full w-px h-10 -translate-x-1/2 bg-gradient-to-b from-[#00d9ff]/30 to-transparent hidden sm:block" />
                    )}
                  </div>

                  {/* Content */}
                  <motion.div
                    className="flex-1 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#00d9ff]/15 hover:bg-white/[0.04] transition-all duration-300"
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <s.icon className="w-5 h-5 text-[#00d9ff]" />
                      <h3 className="text-lg font-bold">{s.title}</h3>
                    </div>
                    <p className="text-[#666] text-sm leading-relaxed">{s.desc}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────── */}
      <section id="pricing" className="py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative">
        <GlowOrb className="w-[500px] h-[500px] -left-40 bottom-0 bg-[#00ff88]/5" />

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-xs font-bold tracking-widest text-[#00ff88] uppercase">Pricing</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4">Simple pricing</h2>
            <p className="text-[#666] max-w-xl mx-auto">Start free. Upgrade when you need more. No hidden fees.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className={`relative p-7 rounded-2xl border transition-all duration-300 overflow-hidden ${plan.highlight
                  ? 'border-[#00d9ff]/40 bg-[#00d9ff]/5 ring-2 ring-[#00d9ff]/20'
                  : 'border-white/8 bg-white/[0.02] hover:border-white/15'
                }`}
              >
                {plan.highlight && (
                  <>
                    {/* Shimmer effect on Pro */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00d9ff]/5 to-transparent animate-pulse" />
                    <div className="absolute top-4 right-4">
                      <span className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-[#00d9ff]/20 text-[#00d9ff] font-bold">
                        <Star className="w-3 h-3 fill-current" /> Popular
                      </span>
                    </div>
                  </>
                )}

                <div className="relative z-10">
                  <h3 className="text-xl font-black mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black text-[#00d9ff]">{plan.price}</span>
                    <span className="text-[#555] text-sm">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-sm">
                        <Check className="w-4 h-4 text-[#00ff88] flex-shrink-0" />
                        <span className="text-[#ccc]">{feat}</span>
                      </li>
                    ))}
                    {plan.missing.map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-sm opacity-40 line-through">
                        <div className="w-4 h-4 rounded-full border border-[#444] flex-shrink-0" />
                        <span className="text-[#555]">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${plan.highlight
                      ? 'bg-[#00d9ff] text-[#0a0a0a] hover:bg-[#00d9ff]/90 shadow-lg shadow-[#00d9ff]/20'
                      : 'border border-white/10 hover:border-[#00d9ff]/30 hover:bg-white/5'
                    }`}
                  >
                    {plan.cta}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ───────────────────────────────────── */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 relative overflow-hidden">
        <GlowOrb className="w-[800px] h-[800px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00d9ff]/6" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative"
        >
          <h2 className="text-4xl sm:text-6xl font-extrabold mb-6 leading-tight">
            Ready to{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #00d9ff, #c644ff)' }}>
              revolutionize
            </span>
            <br />your presentations?
          </h2>
          <p className="text-lg text-[#666] mb-10 max-w-2xl mx-auto">
            Join thousands creating beautiful slides with AI. Start free, no credit card required.
          </p>
          <MagneticButton
            href="/dashboard/new"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-[#0a0a0a] font-bold text-lg cursor-pointer relative overflow-hidden group transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#00d9ff]/30"
            style={{ background: 'linear-gradient(135deg, #00d9ff, #c644ff)' } as React.CSSProperties}
          >
            <Sparkles className="w-5 h-5" />
            Create Your First Presentation
            <ChevronRight className="w-5 h-5" />
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
          </MagneticButton>
        </motion.div>
      </section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#00d9ff] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#0a0a0a]" />
                </div>
                <span className="font-bold text-lg">PresentAI</span>
              </div>
              <p className="text-sm text-[#555] max-w-xs leading-relaxed">
                Create beautiful, AI-generated presentations in seconds. Powered by Google Gemini and Spline 3D.
              </p>
            </div>
            {[
              { heading: 'Product', links: ['Features', 'Pricing', 'Documentation', 'Changelog'] },
              { heading: 'Company', links: ['About', 'Blog', 'Contact', 'Careers'] },
              { heading: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Security'] },
            ].map((col) => (
              <div key={col.heading}>
                <h4 className="font-bold text-sm mb-4 text-[#fafafa]">{col.heading}</h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <motion.a
                        href="#"
                        className="text-sm text-[#555] hover:text-[#00d9ff] transition-colors"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.15 }}
                      >
                        {l}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#444]">© 2025 PresentAI. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {['Twitter', 'GitHub', 'LinkedIn'].map((l) => (
                <motion.a
                  key={l}
                  href="#"
                  className="text-sm text-[#444] hover:text-[#fafafa] transition-colors"
                  whileHover={{ y: -2 }}
                >
                  {l}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
