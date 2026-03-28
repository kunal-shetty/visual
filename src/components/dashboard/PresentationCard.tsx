'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { MoreVertical, Play, Edit3, Trash2, Share2 } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { formatDate, templateConfig } from '@/lib/utils'
import type { Presentation } from '@/types'

const templateColors: Record<string, string> = {
  minimal: 'linear-gradient(135deg, #f8f4ff, #ede5ff)',
  corporate: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
  gradient: 'linear-gradient(135deg, #7B2FFF, #FF3DAA)',
  glass: 'linear-gradient(135deg, #0a0612, #1c1535)',
}

interface Props {
  presentation: Presentation
  onDelete: () => void
  onOpen: () => void
}

export function PresentationCard({ presentation, onDelete, onOpen }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
      className="group rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', boxShadow: 'var(--shadow-xs)' }}>
      {/* Preview */}
      <div className="h-36 relative flex items-center justify-center overflow-hidden"
        style={{ background: templateColors[presentation.template] }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <p className="font-serif text-white text-lg font-bold text-center px-4 line-clamp-2 relative z-10">
          {presentation.title}
        </p>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button onClick={onOpen} className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all hover:scale-110">
            <Play size={18} />
          </button>
          <button onClick={onOpen} className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-all hover:scale-110">
            <Edit3 size={18} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-sm truncate" style={{ color: 'var(--c-text-1)' }}>{presentation.title}</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>
              {presentation.slide_count} slides · {templateConfig[presentation.template]?.label} · {formatDate(presentation.updated_at)}
            </p>
          </div>
          <div className="relative flex-shrink-0">
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-1.5 rounded-lg transition-all hover:scale-110"
              style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-3)' }}>
              <MoreVertical size={14} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 w-40 rounded-xl overflow-hidden z-20 shadow-lg"
                style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
                onMouseLeave={() => setMenuOpen(false)}>
                {[
                  { icon: Edit3, label: 'Edit', action: onOpen },
                  { icon: Share2, label: 'Share', action: () => {} },
                  { icon: Trash2, label: 'Delete', action: onDelete, danger: true },
                ].map(({ icon: Icon, label, action, danger }) => (
                  <button key={label} onClick={() => { action(); setMenuOpen(false) }}
                    className="flex items-center gap-2 w-full px-3 py-2.5 text-sm transition-all hover:opacity-80"
                    style={{ color: danger ? 'var(--c-danger)' : 'var(--c-text-2)' }}>
                    <Icon size={14} /> {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="mt-3">
          <Badge status={presentation.status} />
        </div>
      </div>
    </motion.div>
  )
}
