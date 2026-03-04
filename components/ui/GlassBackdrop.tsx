'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface GlassBackdropProps {
  children?: React.ReactNode
  className?: string
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  opacity?: 'light' | 'medium' | 'dark'
  glow?: boolean
}

export function GlassBackdrop({
  children,
  className = '',
  blur = 'md',
  opacity = 'medium',
  glow = false,
}: GlassBackdropProps) {
  const blurAmount = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl',
  }

  const bgOpacity = {
    light: 'bg-white/5 dark:bg-black/10',
    medium: 'bg-white/10 dark:bg-black/20',
    dark: 'bg-white/20 dark:bg-black/40',
  }

  const borderColor = 'border border-white/10 dark:border-white/5'

  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
      transition={{ duration: 0.3 }}
      className={`
        ${blurAmount[blur]}
        ${bgOpacity[opacity]}
        ${borderColor}
        rounded-2xl
        ${glow ? 'shadow-lg shadow-pink/20 dark:shadow-pink/10' : ''}
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
