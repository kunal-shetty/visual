import { HelpCircle, Keyboard, Zap, BookOpen } from 'lucide-react'

const shortcuts = [
  { key: '→ / Space', desc: 'Next slide' },
  { key: '←', desc: 'Previous slide' },
  { key: 'F', desc: 'Fullscreen' },
  { key: 'ESC', desc: 'Exit present' },
]

const faqs = [
  { q: 'How many slides does my presentation get?', a: 'Slide count = duration × 1.2. A 5-min deck gets ~6 slides, 10-min gets ~12.' },
  { q: 'Can I switch templates after generating?', a: 'Yes! Template switching is instant and non-destructive — your content is never lost.' },
  { q: 'How do I share a presentation?', a: 'Open a deck, click Share in the editor toolbar to get a shareable link.' },
]

export default function HelpPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="font-serif text-3xl font-bold" style={{ color: 'var(--c-text-1)' }}>Help & Docs</h1>

      {/* Shortcuts */}
      <div className="p-6 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
        <div className="flex items-center gap-2 mb-4">
          <Keyboard size={18} style={{ color: 'var(--c-primary)' }} />
          <h2 className="font-semibold" style={{ color: 'var(--c-text-1)' }}>Keyboard Shortcuts</h2>
        </div>
        <div className="space-y-2">
          {shortcuts.map(({ key, desc }) => (
            <div key={key} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid var(--c-border)' }}>
              <span className="text-sm" style={{ color: 'var(--c-text-2)' }}>{desc}</span>
              <kbd className="px-2 py-1 rounded-lg text-xs font-mono" style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-1)', border: '1px solid var(--c-border)' }}>{key}</kbd>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="p-6 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle size={18} style={{ color: 'var(--c-primary)' }} />
          <h2 className="font-semibold" style={{ color: 'var(--c-text-1)' }}>FAQ</h2>
        </div>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q}>
              <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--c-text-1)' }}>{q}</h3>
              <p className="text-sm" style={{ color: 'var(--c-text-3)' }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
