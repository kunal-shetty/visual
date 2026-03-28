'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

export function ScreenTransition({ active, onComplete }: any) {
  useEffect(() => {
    if (!active) return
    const t = setTimeout(onComplete, 1500)
    return () => clearTimeout(t)
  }, [active, onComplete])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-[9999] overflow-hidden"
        >
          {/* PEEL LAYER */}
          <motion.div
            initial={{
              y: '100%',
              borderTopLeftRadius: '100%',
              borderTopRightRadius: '100%',
            }}
            animate={{
              y: '0%',
              borderTopLeftRadius: '0%',
              borderTopRightRadius: '0%',
            }}
            exit={{
              y: '-100%',
            }}
            transition={{
              duration: 0.9,
              ease: [0.7, 0, 0.3, 1],
            }}
            className="absolute inset-0 gradient-primary"
            style={{
              boxShadow: '0 -40px 80px rgba(0,0,0,0.3)',
            }}
          />

          {/* CONTENT FADE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <h1 className="text-white text-3xl font-bold">
              Loading your workspace ✨
            </h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}