import { cn } from '@/lib/utils'
import type { BadgeStatus } from '@/types'

const statusConfig: Record<BadgeStatus, { label: string; style: React.CSSProperties }> = {
  draft: { label: 'Draft', style: { background: 'rgba(255,152,0,0.12)', color: '#FF9800' } },
  generating: { label: 'Generating', style: { background: 'rgba(59,123,255,0.12)', color: '#3B7BFF' } },
  complete: { label: 'Complete', style: { background: 'rgba(0,196,140,0.12)', color: '#00C48C' } },
  published: { label: 'Published', style: { background: 'rgba(123,47,255,0.12)', color: '#7B2FFF' } },
  error: { label: 'Error', style: { background: 'rgba(255,59,59,0.12)', color: '#FF3B3B' } },
}

export function Badge({ status, className }: { status: BadgeStatus; className?: string }) {
  const config = statusConfig[status]
  return (
    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide', className)}
      style={config.style}>
      {status === 'generating' && (
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      )}
      {config.label}
    </span>
  )
}
