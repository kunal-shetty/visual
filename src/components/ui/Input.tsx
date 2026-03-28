'use client'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  success?: boolean
}

export function Input({ label, error, success, className, ...props }: InputProps) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium" style={{ color: 'var(--c-text-2)' }}>{label}</label>
      )}
      <input
        {...props}
        onFocus={e => { setFocused(true); props.onFocus?.(e) }}
        onBlur={e => { setFocused(false); props.onBlur?.(e) }}
        className={cn(
          'w-full h-11 px-4 rounded-xl text-sm outline-none transition-all duration-200',
          className
        )}
        style={{
          background: 'var(--c-surface-2)',
          border: `1.5px solid ${error ? 'var(--c-danger)' : success ? 'var(--c-green)' : focused ? 'var(--c-primary)' : 'var(--c-border)'}`,
          color: 'var(--c-text-1)',
          boxShadow: focused ? `0 0 0 4px ${error ? 'rgba(255,59,59,0.12)' : 'rgba(123,47,255,0.12)'}` : 'none',
        }}
      />
      {error && <p className="text-xs" style={{ color: 'var(--c-danger)' }}>{error}</p>}
    </div>
  )
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium" style={{ color: 'var(--c-text-2)' }}>{label}</label>}
      <textarea
        {...props}
        onFocus={e => { setFocused(true); props.onFocus?.(e) }}
        onBlur={e => { setFocused(false); props.onBlur?.(e) }}
        className={cn('w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none', className)}
        style={{
          background: 'var(--c-surface-2)',
          border: `1.5px solid ${error ? 'var(--c-danger)' : focused ? 'var(--c-primary)' : 'var(--c-border)'}`,
          color: 'var(--c-text-1)',
          boxShadow: focused ? '0 0 0 4px rgba(123,47,255,0.12)' : 'none',
        }}
      />
      {error && <p className="text-xs" style={{ color: 'var(--c-danger)' }}>{error}</p>}
    </div>
  )
}
