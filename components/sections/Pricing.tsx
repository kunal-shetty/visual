'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Check, Sparkles, Zap, Building2, Rocket } from 'lucide-react'

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/forever',
    icon: Sparkles,
    description: 'Perfect for trying out Visual',
    color: '#8b5cf6',
    gradient: 'from-purple-500/10 to-blue-500/5',
    features: [
      '5 presentations per month',
      'All 6 templates',
      '8 accent colors',
      'HTML export',
      'Up to 10 slides',
      'Speaker notes',
    ],
    cta: 'Get started free',
    ctaStyle: 'outline' as const,
    popular: false,
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    icon: Zap,
    description: 'For professionals who present often',
    color: '#f59e0b',
    gradient: 'from-yellow-500/15 to-orange-500/10',
    features: [
      'Unlimited presentations',
      'All 6 templates',
      'Custom accent colors',
      'Context image upload (4 images)',
      'Up to 20 slides',
      'Speaker notes',
      'Priority generation',
      'Download history',
    ],
    cta: 'Start Pro trial',
    ctaStyle: 'gradient' as const,
    popular: true,
  },
  {
    name: 'Team',
    price: '$39',
    period: '/month',
    icon: Building2,
    description: 'For teams that collaborate',
    color: '#3b82f6',
    gradient: 'from-blue-500/10 to-purple-500/5',
    features: [
      'Everything in Pro',
      '5 team seats',
      'Shared presentation library',
      'Team templates',
      'Up to 30 slides',
      'Analytics dashboard',
      'Priority support',
      'Custom branding',
    ],
    cta: 'Start team trial',
    ctaStyle: 'outline' as const,
    popular: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="py-32 relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 badge-purple px-4 py-1.5 text-xs font-mono tracking-widest uppercase mb-6">
            <Rocket className="w-3 h-3" />
            Simple pricing
          </div>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight mb-4" style={{ color: 'var(--foreground)' }}>
            Start free.{' '}
            <span className="text-gradient-warm">Scale when ready.</span>
          </h2>
          <p className="max-w-lg mx-auto text-lg" style={{ color: 'var(--muted-foreground)' }}>
            No hidden fees. Cancel anytime. Upgrade only when Visual becomes indispensable.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan, i) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl p-8 ${plan.popular ? 'ring-2' : ''}`}
                style={{
                  background: 'var(--card)',
                  border: plan.popular ? 'none' : '1px solid var(--border)',
                  ringColor: plan.popular ? plan.color : undefined,
                  boxShadow: plan.popular ? `0 0 0 2px ${plan.color}, 0 20px 60px rgba(245,158,11,0.2)` : undefined,
                }}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full text-xs font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${plan.color}, #ea580c)` }}
                  >
                    ✦ Most Popular
                  </div>
                )}

                {/* Background gradient */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${plan.gradient} pointer-events-none`} />

                <div className="relative z-10">
                  {/* Plan header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}25` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: plan.color }} />
                    </div>
                    <div>
                      <div className="font-semibold" style={{ color: 'var(--foreground)' }}>{plan.name}</div>
                      <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{plan.description}</div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-6">
                    <span
                      className="font-display text-5xl font-bold"
                      style={{ color: plan.popular ? plan.color : 'var(--foreground)' }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{plan.period}</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                        <span style={{ color: 'var(--foreground)' }}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  {plan.ctaStyle === 'gradient' ? (
                    <Link
                      href="/dashboard"
                      className="block text-center py-3.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
                      style={{ background: `linear-gradient(135deg, ${plan.color}, #ea580c)`, boxShadow: `0 4px 20px ${plan.color}40` }}
                    >
                      {plan.cta}
                    </Link>
                  ) : (
                    <Link
                      href="/dashboard"
                      className="block text-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        border: `1px solid ${plan.color}40`,
                        color: plan.color,
                        background: `${plan.color}08`,
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = `${plan.color}15`
                        e.currentTarget.style.borderColor = plan.color
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = `${plan.color}08`
                        e.currentTarget.style.borderColor = `${plan.color}40`
                      }}
                    >
                      {plan.cta}
                    </Link>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Feature hero image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 relative rounded-3xl overflow-hidden"
          style={{ border: '1px solid var(--border)' }}
        >
          <Image
            src="/feature-hero.png"
            alt="Visual AI creative generation"
            width={1200}
            height={450}
            className="w-full h-72 object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.45)' }}>
            <div className="text-center text-white">
              <h3 className="font-display text-3xl font-bold mb-3">Ready to transform your ideas?</h3>
              <p className="mb-6 text-white/70">Join 14,000+ professionals already using Visual</p>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
              >
                <Sparkles className="w-4 h-4" />
                Start for free
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}