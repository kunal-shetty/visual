'use client'
import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { SlideRenderer } from '@/components/slides/SlideRenderer'
import type { Presentation } from '@/types'

export default function PresentPage() {
  const params = useParams()
  const router = useRouter()
  const [presentation, setPresentation] = useState<Presentation | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase.from('presentations').select('*').eq('id', params.id).single()
      .then(({ data }) => data && setPresentation(data as Presentation))
  }, [params.id, supabase])

  const goTo = useCallback((dir: 'prev' | 'next') => {
    if (!presentation) return
    setActiveSlide(i => dir === 'prev' ? Math.max(0, i - 1) : Math.min(presentation.slides.length - 1, i + 1))
  }, [presentation])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') goTo('next')
      if (e.key === 'ArrowLeft') goTo('prev')
      if (e.key === 'Escape') router.back()
      if (e.key === 'f' || e.key === 'F') document.documentElement.requestFullscreen?.()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [goTo, router])

  let controlsTimer: ReturnType<typeof setTimeout>
  const handleMouseMove = () => {
    setShowControls(true)
    clearTimeout(controlsTimer)
    controlsTimer = setTimeout(() => setShowControls(false), 3000)
  }

  if (!presentation) return (
    <div className="flex items-center justify-center h-screen bg-black">
      <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
    </div>
  )

  const slide = presentation.slides[activeSlide]

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden cursor-none"
      onMouseMove={handleMouseMove} style={{ cursor: showControls ? 'default' : 'none' }}>
      <AnimatePresence mode="wait">
        <motion.div key={activeSlide} className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}>
          <SlideRenderer slide={slide} template={presentation.template} fullscreen />
        </motion.div>
      </AnimatePresence>

      {/* Controls overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {/* Top bar */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-5"
              style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)' }}>
              <span className="text-white/80 text-sm font-medium">{presentation.title}</span>
              <div className="flex items-center gap-3">
                <button onClick={() => document.documentElement.requestFullscreen?.()}
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all">
                  <Maximize2 size={18} />
                </button>
                <button onClick={() => router.back()}
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Bottom controls */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-6 pb-8"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}>
              <button onClick={() => goTo('prev')} disabled={activeSlide === 0}
                className="p-3 rounded-full text-white/70 hover:text-white hover:bg-white/20 disabled:opacity-30 transition-all">
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-2">
                {presentation.slides.map((_, i) => (
                  <button key={i} onClick={() => setActiveSlide(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === activeSlide ? '24px' : '8px',
                      height: '8px',
                      background: i === activeSlide ? 'white' : 'rgba(255,255,255,0.4)',
                    }} />
                ))}
              </div>
              <button onClick={() => goTo('next')} disabled={activeSlide === presentation.slides.length - 1}
                className="p-3 rounded-full text-white/70 hover:text-white hover:bg-white/20 disabled:opacity-30 transition-all">
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="absolute bottom-4 right-8 text-white/40 text-xs">
              {activeSlide + 1} / {presentation.slides.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
