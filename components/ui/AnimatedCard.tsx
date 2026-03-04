'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface AnimatedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  animationType?: 'lift' | 'glow' | 'border' | 'none'
  delay?: number
  children?: React.ReactNode
}

export const AnimatedCard = React.forwardRef<HTMLDivElement, AnimatedCardProps>(
  (
    {
      className,
      animationType = 'lift',
      delay = 0,
      children,
      ...props
    },
    ref
  ) => {
    if (animationType === 'none') {
      return (
        <div ref={ref} className={className} {...props}>
          {children}
        </div>
      )
    }

    if (animationType === 'glow') {
      return (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.3 }}
          whileHover={{
            boxShadow: '0 0 32px rgba(236, 72, 153, 0.4)',
            borderColor: 'rgba(236, 72, 153, 0.5)',
          }}
          className={className}
          {...props}
        >
          {children}
        </motion.div>
      )
    }

    if (animationType === 'border') {
      return (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.3 }}
          whileHover={{
            borderColor: 'rgba(236, 72, 153, 0.8)',
            boxShadow: '0 8px 24px rgba(236, 72, 153, 0.15)',
          }}
          className={className}
          {...props}
        >
          {children}
        </motion.div>
      )
    }

    // Lift animation (default)
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.3 }}
        whileHover={{
          y: -8,
          boxShadow: '0 16px 40px rgba(236, 72, 153, 0.2)',
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

AnimatedCard.displayName = 'AnimatedCard'
