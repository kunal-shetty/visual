'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import React from 'react'
import { Button, buttonVariants } from './button'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

interface AnimatedButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  animationType?: 'spring' | 'glow' | 'lift' | 'none'
}

export const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      animationType = 'lift',
      children,
      ...props
    },
    ref
  ) => {
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const rotateX = useTransform(y, [-100, 100], [1, -1])
    const rotateY = useTransform(x, [-100, 100], [-1, 1])

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      x.set((e.clientX - centerX) * 0.1)
      y.set((e.clientY - centerY) * 0.1)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    if (animationType === 'none') {
      return (
        <Button
          ref={ref}
          className={className}
          variant={variant}
          size={size}
          {...props}
        >
          {children}
        </Button>
      )
    }

    if (animationType === 'glow') {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{
            boxShadow: [
              'none',
              '0 0 20px rgba(236, 72, 153, 0.5)',
              '0 0 40px rgba(168, 85, 247, 0.3)',
            ],
          }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <Button
            ref={ref}
            className={className}
            variant={variant}
            size={size}
            {...props}
          >
            {children}
          </Button>
        </motion.div>
      )
    }

    if (animationType === 'lift') {
      return (
        <motion.button
          ref={ref}
          whileHover={{
            y: -4,
            boxShadow: '0 12px 32px rgba(236, 72, 153, 0.3)',
          }}
          whileTap={{ scale: 0.95, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={cn(buttonVariants({ variant, size, className }))}
          {...props}
        >
          {children}
        </motion.button>
      )
    }

    // Spring animation (default)
    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          perspective: 1000,
          transformStyle: 'preserve-3d',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

AnimatedButton.displayName = 'AnimatedButton'
