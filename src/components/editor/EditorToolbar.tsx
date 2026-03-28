'use client'
import { Type, Image, BarChart2, Quote, List, AlignLeft } from 'lucide-react'

const tools = [
  { icon: Type, label: 'Text' },
  { icon: Image, label: 'Image' },
  { icon: BarChart2, label: 'Chart' },
  { icon: Quote, label: 'Quote' },
  { icon: List, label: 'List' },
  { icon: AlignLeft, label: 'Layout' },
]

export function EditorToolbar({ template }: { template: string }) {
  return (
    <div className="flex items-center gap-2 px-6 py-2 overflow-x-auto" style={{ borderBottom: '1px solid var(--c-border)', background: 'var(--c-surface)' }}>
      <span className="text-xs font-semibold mr-2 flex-shrink-0" style={{ color: 'var(--c-text-3)' }}>ADD</span>
      {tools.map(({ icon: Icon, label }) => (
        <button key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium flex-shrink-0 transition-all hover:scale-105"
          style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-2)', border: '1px solid var(--c-border)' }}>
          <Icon size={13} />
          {label}
        </button>
      ))}
      <div className="ml-auto flex-shrink-0 flex items-center gap-2">
        <span className="text-xs" style={{ color: 'var(--c-text-3)' }}>Template:</span>
        <span className="text-xs font-semibold capitalize px-2 py-1 rounded-lg" style={{ background: 'var(--c-surface-2)', color: 'var(--c-primary)' }}>{template}</span>
      </div>
    </div>
  )
}
