import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const variants = {
  primary: 'text-white gradient-primary hover:shadow-lg hover:shadow-purple-500/25 active:scale-95',
  secondary: 'border hover:opacity-90 active:scale-95',
  ghost: 'hover:opacity-80 active:scale-95',
  danger: 'active:scale-95',
  accent: 'text-white gradient-accent active:scale-95',
}

const sizes = { sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5', md: 'px-4 py-2 text-sm rounded-xl gap-2', lg: 'px-6 py-3 text-base rounded-xl gap-2.5' }

export function Button({ variant = 'primary', size = 'md', loading, children, className, style, ...props }: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    ...(variant === 'secondary' ? { background: 'var(--c-surface-2)', borderColor: 'var(--c-border)', color: 'var(--c-text-2)' } : {}),
    ...(variant === 'ghost' ? { background: 'transparent', color: 'var(--c-text-2)' } : {}),
    ...(variant === 'danger' ? { background: 'rgba(255,59,59,0.1)', color: 'var(--c-danger)' } : {}),
    ...style,
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap',
        variants[variant], sizes[size], className
      )}
      style={baseStyle}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader2 size={14} className="animate-spin" /> : children}
    </button>
  )
}
