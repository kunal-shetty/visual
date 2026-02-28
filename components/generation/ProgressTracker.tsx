'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ProgressTrackerProps } from '@/lib/types/index'
import { CheckCircle2, AlertCircle, Loader2, Clock } from 'lucide-react'

// Maps SSE stage names to display labels
const stageLabels: Record<string, string> = {
  prompt_enhancer: 'Enhancing prompt',
  slide_generator: 'Generating slides',
  image_planner: 'Planning images',
  ui_composer: 'Composing UI',
  review_polish: 'Reviewing & polishing',
  enhancing: 'Enhancing prompt',
  generating_slides: 'Generating slides',
  planning_images: 'Planning images',
  generating_images: 'Generating images',
  composing_ui: 'Composing UI',
  reviewing: 'Reviewing & polishing',
  complete: 'Complete',
  failed: 'Failed',
}

const stageOrder = [
  'prompt_enhancer',
  'slide_generator',
  'image_planner',
  'ui_composer',
  'review_polish',
]

export default function ProgressTracker({ progress, isStreaming, error }: ProgressTrackerProps) {
  const currentStageStr = String(progress.stage)
  const currentIdx = stageOrder.indexOf(currentStageStr)

  const isStageComplete = (stage: string) => {
    const si = stageOrder.indexOf(stage)
    return si < currentIdx || (si === currentIdx && progress.percentage >= 60)
  }

  const isStageCurrent = (stage: string) => stage === currentStageStr

  const getEstimatedTimeRemaining = () => {
    const remaining = Math.max(1, Math.ceil((100 - progress.percentage) / 8))
    return remaining < 60 ? `~${remaining}s` : `~${Math.ceil(remaining / 60)}m`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold mb-1">Generating Your Presentation</h3>
          <div className="flex items-center gap-2 text-sm text-[#666]">
            <Clock className="w-3.5 h-3.5" />
            <span>Estimated: {getEstimatedTimeRemaining()} remaining</span>
          </div>
        </div>
        <motion.div
          key={progress.percentage}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-3xl font-black text-[#00d9ff]"
        >
          {Math.round(progress.percentage)}%
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: 'linear-gradient(90deg, #00d9ff, #c644ff)' }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress.percentage}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        {/* Shimmer */}
        <motion.div
          className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{ x: ['-100%', '500%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{ left: 0 }}
        />
      </div>

      {/* Stages List */}
      <div className="space-y-3">
        {stageOrder.map((stage, i) => {
          const complete = isStageComplete(stage)
          const current = isStageCurrent(stage)
          const failed = !!error && current
          const inactive = !complete && !current

          return (
            <motion.div
              key={stage}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-300 ${
                current && !failed ? 'bg-[#00d9ff]/5 border border-[#00d9ff]/15' :
                complete ? 'bg-white/[0.02]' :
                'opacity-40'
              }`}
            >
              {/* Icon */}
              <div className="flex-shrink-0 mt-0.5">
                <AnimatePresence mode="wait">
                  {complete && !failed ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#00ff88]" />
                    </motion.div>
                  ) : current && !failed ? (
                    <motion.div
                      key="spin"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Loader2 className="w-5 h-5 text-[#00d9ff]" />
                    </motion.div>
                  ) : failed ? (
                    <motion.div key="error" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    </motion.div>
                  ) : (
                    <div key="idle" className="w-5 h-5 rounded-full border border-white/15 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Label */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${complete ? 'text-[#fafafa]' : current ? 'text-[#00d9ff]' : 'text-[#555]'}`}>
                  {stageLabels[stage] ?? stage}
                </p>
                {current && progress.messages.length > 0 && (
                  <motion.p
                    key={progress.messages[progress.messages.length - 1]}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-[#666] mt-0.5 truncate"
                  >
                    {progress.messages[progress.messages.length - 1]}
                  </motion.p>
                )}
              </div>

              {/* Stage number */}
              <span className={`text-xs font-mono ${complete ? 'text-[#00ff88]' : inactive ? 'text-[#333]' : 'text-[#00d9ff]'}`}>
                {i + 1}/{stageOrder.length}
              </span>
            </motion.div>
          )
        })}
      </div>

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-red-500/10 border border-red-500/20"
        >
          <p className="text-sm text-red-400 font-semibold mb-1">{error.message}</p>
          {error.retryable && (
            <p className="text-xs text-red-400/70">The system will automatically retry.</p>
          )}
        </motion.div>
      )}
    </div>
  )
}
