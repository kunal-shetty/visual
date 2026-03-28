'use client'
import { motion } from 'framer-motion'
import type { Slide, Template } from '@/types'

interface Props {
  slides: Slide[]
  activeIndex: number
  template: Template
  onSelect: (i: number) => void
}

const typeColors: Record<string, string> = {
  title: '#7B2FFF', content: '#3B7BFF', quote: '#FF3DAA',
  chart: '#00C48C', summary: '#FF9800', image: '#A855F7', diagram: '#F472B6',
}

export function SlidePanel({ slides, activeIndex, template, onSelect }: Props) {
  return (
    <aside className="hidden md:flex flex-col w-52 lg:w-60 h-full overflow-y-auto flex-shrink-0"
      style={{ background: 'var(--c-surface)', borderRight: '1px solid var(--c-border)' }}>
      <div className="p-3 text-xs font-semibold uppercase tracking-widest sticky top-0 z-10"
        style={{ background: 'var(--c-surface)', borderBottom: '1px solid var(--c-border)', color: 'var(--c-text-3)' }}>
        {slides.length} slides
      </div>
      <div className="p-3 space-y-2 flex-1">
        {slides.map((slide, i) => (
          <motion.button key={slide.id || i} onClick={() => onSelect(i)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="w-full rounded-xl overflow-hidden text-left transition-all"
            style={{
              border: `2px solid ${i === activeIndex ? 'var(--c-primary)' : 'transparent'}`,
              boxShadow: i === activeIndex ? '0 0 0 2px rgba(123,47,255,0.2)' : 'none',
            }}>
            {/* Mini preview */}
            <div className="h-16 flex items-center justify-center relative"
              style={{ background: template === 'gradient' ? 'linear-gradient(135deg,#7B2FFF,#FF3DAA)' : template === 'glass' ? '#0A0612' : template === 'corporate' ? '#1e3a5f' : '#f5f0ff' }}>
              <div className="text-center px-2">
                <div className="text-xs font-bold truncate text-white opacity-90 leading-tight"
                  style={{ color: template === 'minimal' ? '#160D30' : 'white', fontSize: '8px' }}>
                  {slide.heading || slide.quote?.slice(0, 30) || slide.type}
                </div>
              </div>
            </div>
            {/* Label */}
            <div className="px-2 py-1.5 flex items-center gap-2"
              style={{ background: 'var(--c-surface-2)' }}>
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: typeColors[slide.type] || '#7B2FFF' }} />
              <span className="text-xs capitalize truncate" style={{ color: 'var(--c-text-2)' }}>{slide.type}</span>
              <span className="text-xs ml-auto flex-shrink-0" style={{ color: 'var(--c-text-3)' }}>{i + 1}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </aside>
  )
}
