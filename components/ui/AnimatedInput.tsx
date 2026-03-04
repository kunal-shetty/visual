'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnimatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export const AnimatedInput = React.forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ className, label, error, icon, type = 'text', ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false)

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full space-y-2"
      >
        {label && (
          <motion.label
            className="block text-sm font-medium text-foreground"
            animate={{
              fontSize: isFocused ? '13px' : '14px',
              color: isFocused ? 'rgb(236, 72, 153)' : 'rgb(var(--foreground-rgb))',
            }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.label>
        )}

        <motion.div
          className="relative"
          animate={{
            boxShadow: isFocused
              ? '0 0 0 3px rgba(236, 72, 153, 0.1), 0 0 0 1px rgba(236, 72, 153, 0.5)'
              : 'none',
          }}
          transition={{ duration: 0.2 }}
        >
          {icon && (
            <motion.div
              className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
              animate={{
                color: isFocused ? 'rgb(236, 72, 153)' : 'rgb(var(--muted-foreground-rgb))',
                scale: isFocused ? 1.1 : 1,
              }}
              transition={{ duration: 0.2 }}
            >
              {icon}
            </motion.div>
          )}

          <input
            ref={ref}
            type={type}
            className={cn(
              'w-full h-10 px-3 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 outline-none',
              icon && 'pl-10',
              error && 'border-destructive',
              className
            )}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />

          {/* Focus ring animation */}
          {isFocused && (
            <motion.div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(168, 85, 247, 0.05))',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </motion.div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-destructive"
          >
            {error}
          </motion.p>
        )}
      </motion.div>
    )
  }
)

AnimatedInput.displayName = 'AnimatedInput'
