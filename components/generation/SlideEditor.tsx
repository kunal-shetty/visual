'use client'

import { useState } from 'react'
import { Slide } from '@/lib/types'
import { Copy, Trash2, Plus, ChevronUp, ChevronDown } from 'lucide-react'

interface SlideEditorProps {
  slide: Slide
  onUpdate: (slide: Slide) => void
  onDelete: () => void
  onDuplicate: () => void
  canMoveUp?: boolean
  canMoveDown?: boolean
  onMoveUp?: () => void
  onMoveDown?: () => void
}

export default function SlideEditor({
  slide,
  onUpdate,
  onDelete,
  onDuplicate,
  canMoveUp = false,
  canMoveDown = false,
  onMoveUp,
  onMoveDown,
}: SlideEditorProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateSlide = (updates: Partial<Slide>) => {
    onUpdate({ ...slide, ...updates })
  }

  return (
    <div className="rounded-lg border border-border/50 bg-card overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 bg-card/50 cursor-pointer hover:bg-card/70 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-sm font-semibold text-accent">
            {slide.slideNumber}
          </div>
          <div className="flex-1">
            <p className="font-medium capitalize">{slide.type} Slide</p>
            <p className="text-sm text-muted-foreground truncate max-w-xs">
              {slide.heading || 'Untitled'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {canMoveUp && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onMoveUp?.()
              }}
              className="p-2 hover:bg-background rounded-lg transition-colors"
              title="Move up"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}

          {canMoveDown && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onMoveDown?.()
              }}
              className="p-2 hover:bg-background rounded-lg transition-colors"
              title="Move down"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation()
              onDuplicate()
            }}
            className="p-2 hover:bg-background rounded-lg transition-colors"
            title="Duplicate slide"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-500 hover:text-red-600"
            title="Delete slide"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-4 space-y-4 border-t border-border/50">
          {/* Heading */}
          <div>
            <label className="block text-sm font-medium mb-1">Heading</label>
            <input
              type="text"
              value={slide.heading || ''}
              onChange={(e) => updateSlide({ heading: e.target.value })}
              placeholder="Enter slide heading"
              className="w-full px-3 py-2 rounded-lg border border-border/50 bg-background focus:ring-2 focus:ring-accent outline-none transition-all text-sm"
            />
          </div>

          {/* Subheading (for title and quote slides) */}
          {['title', 'quote'].includes(slide.type) && (
            <div>
              <label className="block text-sm font-medium mb-1">Subheading</label>
              <input
                type="text"
                value={slide.subheading || ''}
                onChange={(e) => updateSlide({ subheading: e.target.value })}
                placeholder="Enter subheading (optional)"
                className="w-full px-3 py-2 rounded-lg border border-border/50 bg-background focus:ring-2 focus:ring-accent outline-none transition-all text-sm"
              />
            </div>
          )}

          {/* Bullets (for content slides) */}
          {slide.type === 'content' && (
            <div>
              <label className="block text-sm font-medium mb-2">Bullet Points</label>
              <div className="space-y-2">
                {slide.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => {
                        const newBullets = [...slide.bullets]
                        newBullets[idx] = e.target.value
                        updateSlide({ bullets: newBullets })
                      }}
                      className="flex-1 px-3 py-2 rounded-lg border border-border/50 bg-background focus:ring-2 focus:ring-accent outline-none transition-all text-sm"
                    />
                    <button
                      onClick={() => {
                        const newBullets = slide.bullets.filter((_, i) => i !== idx)
                        updateSlide({ bullets: newBullets })
                      }}
                      className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => {
                    updateSlide({ bullets: [...slide.bullets, ''] })
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-dashed border-border/50 hover:bg-card transition-colors text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Bullet
                </button>
              </div>
            </div>
          )}

          {/* Slide Type */}
          <div>
            <label className="block text-sm font-medium mb-2">Slide Type</label>
            <select
              value={slide.type}
              onChange={(e) => updateSlide({ type: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-border/50 bg-background focus:ring-2 focus:ring-accent outline-none transition-all text-sm capitalize"
            >
              <option value="title">Title</option>
              <option value="content">Content</option>
              <option value="image-focus">Image Focus</option>
              <option value="quote">Quote</option>
            </select>
          </div>
        </div>
      )}
    </div>
  )
}
