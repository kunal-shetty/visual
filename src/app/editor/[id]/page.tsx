'use client'
import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Play, Download, Share2, ChevronLeft, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { SlideRenderer } from '@/components/slides/SlideRenderer'
import { SlidePanel } from '@/components/editor/SlidePanel'
import { EditorToolbar } from '@/components/editor/EditorToolbar'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import type { Presentation } from '@/types'

export default function EditorPage() {
  const params = useParams()
  const router = useRouter()
  const [presentation, setPresentation] = useState<Presentation | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchPresentation = useCallback(async () => {
    const { data } = await supabase.from('presentations').select('*').eq('id', params.id).single()
    if (data) { setPresentation(data as Presentation); setLoading(false) }
    else router.push('/dashboard')
  }, [params.id, supabase, router])

  useEffect(() => { fetchPresentation() }, [fetchPresentation])

  const goTo = (dir: 'prev' | 'next') => {
    if (!presentation) return
    setActiveSlide(i => dir === 'prev' ? Math.max(0, i - 1) : Math.min(presentation.slides.length - 1, i + 1))
  }

  if (loading || !presentation) return (
    <div className="flex items-center justify-center h-screen" style={{ background: 'var(--c-bg)' }}>
      <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: 'var(--c-primary)', borderTopColor: 'transparent' }} />
    </div>
  )

  const slide = presentation.slides[activeSlide]

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--c-bg)' }}>
      {/* Slide thumbnails panel */}
      <SlidePanel
        slides={presentation.slides}
        activeIndex={activeSlide}
        template={presentation.template}
        onSelect={setActiveSlide}
      />

      {/* Main editor */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid var(--c-border)', background: 'var(--c-surface)' }}>
          <div className="flex items-center gap-4">
            <button onClick={() => router.push('/dashboard')} className="p-2 rounded-lg transition-all hover:scale-105"
              style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-2)' }}>
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>{presentation.title}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge status={presentation.status} />
                <span className="text-xs" style={{ color: 'var(--c-text-3)' }}>
                  {activeSlide + 1} / {presentation.slides.length}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              <Share2 size={15} />
              Share
            </Button>
            <Button variant="ghost" size="sm">
              <Download size={15} />
              Export
            </Button>
            <Button onClick={() => router.push(`/present/${presentation.id}`)} size="sm">
              <Play size={15} />
              Present
            </Button>
          </div>
        </div>

        <EditorToolbar template={presentation.template} />

        {/* Slide canvas */}
        <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle, var(--c-border) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="relative z-10 w-full max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div key={activeSlide} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}>
                <SlideRenderer slide={slide} template={presentation.template} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 py-4" style={{ borderTop: '1px solid var(--c-border)', background: 'var(--c-surface)' }}>
          <button onClick={() => goTo('prev')} disabled={activeSlide === 0}
            className="p-2 rounded-lg disabled:opacity-30 transition-all hover:scale-110"
            style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-2)' }}>
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-1.5">
            {presentation.slides.map((_, i) => (
              <button key={i} onClick={() => setActiveSlide(i)}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{ background: i === activeSlide ? 'var(--c-primary)' : 'var(--c-border)', transform: i === activeSlide ? 'scale(1.3)' : 'scale(1)' }} />
            ))}
          </div>
          <button onClick={() => goTo('next')} disabled={activeSlide === presentation.slides.length - 1}
            className="p-2 rounded-lg disabled:opacity-30 transition-all hover:scale-110"
            style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-2)' }}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
