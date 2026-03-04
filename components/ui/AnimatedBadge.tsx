'use client'

import { motion } from 'framer-motion'
import React from 'react'
import { cn } from '@/lib/utils'

interface AnimatedBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline' | 'gradient' | 'glow'
  color?: 'pink' | 'purple' | 'orange' | 'blue'
  animated?: boolean
  children: React.ReactNode
}

const colorMap = {
  pink: {
    default: 'bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300',
    outline: 'border border-pink-200 dark:border-pink-800 text-pink-700 dark:text-pink-300',
    gradient:
      'bg-gradient-to-r from-pink-500 to-purple-500 text-white dark:from-pink-600 dark:to-purple-600',
    glow: 'bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300 shadow-lg shadow-pink-400/50',
  },
  purple: {
    default: 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300',
    outline: 'border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300',
    gradient:
      'bg-gradient-to-r from-purple-500 to-orange-500 text-white dark:from-purple-600 dark:to-orange-600',
    glow: 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 shadow-lg shadow-purple-400/50',
  },
  orange: {
    default: 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300',
    outline: 'border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300',
    gradient:
      'bg-gradient-to-r from-orange-500 to-pink-500 text-white dark:from-orange-600 dark:to-pink-600',
    glow: 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 shadow-lg shadow-orange-400/50',
  },
  blue: {
    default: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    outline: 'border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
    gradient:
      'bg-gradient-to-r from-blue-500 to-purple-500 text-white dark:from-blue-600 dark:to-purple-600',
    glow: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 shadow-lg shadow-blue-400/50',
  },
}

export const AnimatedBadge = React.forwardRef<HTMLDivElement, AnimatedBadgeProps>(
  (
    {
      variant = 'default',
      color = 'pink',
      animated = true,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium'
    const colorStyles = colorMap[color][variant]

    if (!animated) {
      return (
        <div
          ref={ref}
          className={cn(baseStyles, colorStyles, className)}
          {...props}
        >
          {children}
        </div>
      )
    }

    if (variant === 'glow') {
      return (
        <motion.div
          ref={ref}
          className={cn(baseStyles, colorStyles, className)}
          animate={{
            boxShadow: [
              'none',
              `0 0 12px var(--${color === 'pink' ? 'pink' : color === 'purple' ? 'purple' : 'orange'})`,
              'none',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          {...props}
        >
          {children}
        </motion.div>
      )
    }

    return (
      <motion.div
        ref={ref}
        className={cn(baseStyles, colorStyles, className)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

AnimatedBadge.displayName = 'AnimatedBadge'
