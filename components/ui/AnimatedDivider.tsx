'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface AnimatedDividerProps {
  variant?: 'line' | 'gradient' | 'dots' | 'dashed'
  className?: string
  animate?: boolean
}

export const AnimatedDivider = React.forwardRef<HTMLDivElement, AnimatedDividerProps>(
  ({ variant = 'line', className = '', animate = true }, ref) => {
    if (variant === 'gradient') {
      return (
        <motion.div
          ref={ref}
          className={`h-px bg-gradient-to-r from-transparent via-pink via-50% to-transparent ${className}`}
          initial={animate ? { opacity: 0 } : undefined}
          animate={animate ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6 }}
        />
      )
    }

    if (variant === 'dots') {
      return (
        <motion.div
          ref={ref}
          className={`flex items-center justify-center gap-2 ${className}`}
          initial={animate ? { opacity: 0 } : undefined}
          animate={animate ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1 h-1 rounded-full bg-border"
              animate={animate ? { scale: [1, 1.5, 1] } : undefined}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      )
    }

    if (variant === 'dashed') {
      return (
        <motion.div
          ref={ref}
          className={`h-px border-t border-dashed border-border ${className}`}
          initial={animate ? { opacity: 0 } : undefined}
          animate={animate ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6 }}
        />
      )
    }

    return (
      <motion.div
        ref={ref}
        className={`h-px bg-border ${className}`}
        initial={animate ? { opacity: 0, scaleX: 0 } : undefined}
        animate={animate ? { opacity: 1, scaleX: 1 } : undefined}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    )
  }
)

AnimatedDivider.displayName = 'AnimatedDivider'
