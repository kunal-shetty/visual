'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react'
import React from 'react'

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  description?: string
  duration?: number
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
}

const colors = {
  success: {
    bg: 'bg-emerald-50 dark:bg-emerald-950',
    border: 'border-emerald-200 dark:border-emerald-800',
    icon: 'text-emerald-600 dark:text-emerald-400',
    text: 'text-emerald-900 dark:text-emerald-50',
  },
  error: {
    bg: 'bg-red-50 dark:bg-red-950',
    border: 'border-red-200 dark:border-red-800',
    icon: 'text-red-600 dark:text-red-400',
    text: 'text-red-900 dark:text-red-50',
  },
  info: {
    bg: 'bg-blue-50 dark:bg-blue-950',
    border: 'border-blue-200 dark:border-blue-800',
    icon: 'text-blue-600 dark:text-blue-400',
    text: 'text-blue-900 dark:text-blue-50',
  },
  warning: {
    bg: 'bg-yellow-50 dark:bg-yellow-950',
    border: 'border-yellow-200 dark:border-yellow-800',
    icon: 'text-yellow-600 dark:text-yellow-400',
    text: 'text-yellow-900 dark:text-yellow-50',
  },
}

interface AnimatedToastProps {
  toasts: Toast[]
  onRemove?: (id: string) => void
}

export function AnimatedToastContainer({ toasts, onRemove }: AnimatedToastProps) {
  React.useEffect(() => {
    const timers = toasts.map((toast) => {
      if (toast.duration) {
        return setTimeout(() => {
          onRemove?.(toast.id)
        }, toast.duration)
      }
      return null
    })

    return () => {
      timers.forEach((timer) => {
        if (timer) clearTimeout(timer)
      })
    }
  }, [toasts, onRemove])

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon = icons[toast.type]
          const color = colors[toast.type]

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`
                ${color.bg}
                ${color.border}
                border rounded-lg p-4 shadow-lg
                flex items-start gap-3 max-w-sm
              `}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${color.icon}`} />
              <div className="flex-1 min-w-0">
                <h3 className={`font-semibold text-sm ${color.text}`}>{toast.title}</h3>
                {toast.description && (
                  <p className={`text-sm opacity-90 ${color.text} mt-1`}>
                    {toast.description}
                  </p>
                )}
              </div>
              {onRemove && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onRemove(toast.id)}
                  className={`flex-shrink-0 ${color.icon} hover:opacity-80 transition-opacity`}
                >
                  <X className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
