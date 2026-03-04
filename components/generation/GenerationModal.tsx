'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { CheckCircle2, Zap, Sparkles } from 'lucide-react'

interface GenerationModalProps {
  isOpen: boolean
  status: 'generating' | 'processing' | 'complete'
  progress: number
  tokensUsed: number
  totalTokens: number
  currentPhase: string
}

export function GenerationModal({
  isOpen,
  status,
  progress,
  tokensUsed,
  totalTokens,
  currentPhase,
}: GenerationModalProps) {
  const particlesRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen || !particlesRef.current) return

    const particles = particlesRef.current
    particles.innerHTML = ''

    // Create floating particles
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div')
      const size = Math.random() * 4 + 2
      const x = Math.random() * 100
      const y = Math.random() * 100
      const duration = Math.random() * 8 + 6
      const delay = Math.random() * 2

      const colors = ['#ec4899', '#a855f7', '#fb923c', '#f472b6', '#c084fc']
      const color = colors[Math.floor(Math.random() * colors.length)]

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        opacity: ${Math.random() * 0.5 + 0.3};
        box-shadow: 0 0 ${size * 2}px ${color};
      `

      particles.appendChild(particle)

      gsap.to(particle, {
        y: -window.innerHeight - 100,
        opacity: 0,
        duration,
        delay,
        repeat: -1,
        ease: 'none',
      })
    }
  }, [isOpen])

  const phaseLabels = {
    layer1: 'Analyzing your prompt',
    layer2: 'Generating slide content',
    layer3: 'Creating presentation',
  }

  const getPhaseDescription = (phase: string) => {
    return phaseLabels[phase as keyof typeof phaseLabels] || 'Processing'
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0, 0, 0, 0.4)' }}
        >
          {/* Particle background */}
          <div
            ref={particlesRef}
            className="absolute inset-0 pointer-events-none overflow-hidden"
          />

          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 backdrop-blur-sm pointer-events-none"
          />

          {/* Modal content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative z-10 w-full max-w-2xl mx-auto px-6"
          >
            <div className="bg-background/95 backdrop-blur-xl border border-border rounded-2xl p-8 md:p-12 shadow-2xl overflow-hidden">
              {/* Gradient accent top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink via-purple to-orange" />

              {/* Content */}
              <div className="text-center space-y-8">
                {/* Status indicator */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex justify-center"
                >
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-pink/20 to-purple/20 border border-pink/30 flex items-center justify-center">
                    {status === 'complete' ? (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <CheckCircle2 className="w-10 h-10 text-pink" />
                      </motion.div>
                    ) : (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      >
                        <Sparkles className="w-10 h-10 text-purple" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* Title */}
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-foreground">
                    {status === 'complete'
                      ? 'Presentation Ready!'
                      : 'Creating Your Presentation'}
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    {status === 'complete'
                      ? 'Your stunning presentation is ready to download'
                      : getPhaseDescription(currentPhase)}
                  </p>
                </div>

                {/* Progress section */}
                {status !== 'complete' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {/* Progress bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-foreground">
                          Progress
                        </span>
                        <span className="text-sm font-mono text-muted-foreground">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-pink via-purple to-orange rounded-full"
                          style={{
                            boxShadow: '0 0 16px rgba(236, 72, 153, 0.6)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Token usage */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-foreground flex items-center gap-2">
                          <Zap className="w-4 h-4 text-orange" />
                          Token Usage
                        </span>
                        <span className="text-sm font-mono text-muted-foreground">
                          {tokensUsed.toLocaleString()} / {totalTokens.toLocaleString()}
                        </span>
                      </div>
                      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${(tokensUsed / totalTokens) * 100}%`,
                          }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-orange to-orange/60"
                          style={{
                            boxShadow: '0 0 12px rgba(251, 146, 60, 0.5)',
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Action hint */}
                {status === 'complete' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-sm text-muted-foreground"
                  >
                    Click outside or press Escape to continue
                  </motion.p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
