'use client'

import Link from 'next/link'
import { Layers, Github, Twitter, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
                Visual<span className="text-gradient-purple">.ai</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--muted-foreground)' }}>
              Transform any idea into a stunning presentation in seconds using the power of Google Gemini AI.
            </p>
          </div>

          {/* Product */}
          <div>
            <div className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: 'var(--muted-foreground)' }}>Product</div>
            <ul className="space-y-2.5">
              {['Features', 'Templates', 'Pricing', 'Dashboard'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`}
                    className="text-sm transition-colors duration-200 hover:text-gradient-purple"
                    style={{ color: 'var(--foreground)', textDecoration: 'none' }}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: 'var(--muted-foreground)' }}>Legal</div>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm transition-colors duration-200"
                    style={{ color: 'var(--muted-foreground)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
            Made with <Heart className="w-3 h-3 fill-current" style={{ color: 'var(--orange)' }} /> using Google Gemini AI
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="transition-colors" style={{ color: 'var(--muted-foreground)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--purple)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
            ><Github className="w-4 h-4" /></a>
            <a href="#" className="transition-colors" style={{ color: 'var(--muted-foreground)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--blue)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
            ><Twitter className="w-4 h-4" /></a>
          </div>
          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            © 2025 Visual.ai — All rights reserved
          </div>
        </div>
      </div>
    </footer>
  )
}