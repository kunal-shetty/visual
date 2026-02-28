'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { GenerationConfig } from '@/lib/types/index'
import GenerationForm from '@/components/generation/GenerationForm'
import ProgressTracker from '@/components/generation/ProgressTracker'
import { useGeneration } from '@/hooks/useGeneration'
import { ArrowLeft, Download, ExternalLink, RefreshCw, Sparkles } from 'lucide-react'

export default function NewPresentationPage() {
  const { state, startGeneration, cancelGeneration, reset } = useGeneration()
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)

  const handleSubmit = async (config: GenerationConfig) => {
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl)
      setDownloadUrl(null)
    }
    await startGeneration(config)
  }

  const handleDownload = () => {
    if (!state.html) return
    const blob = new Blob([state.html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    setDownloadUrl(url)
    const a = document.createElement('a')
    a.href = url
    a.download = 'presentation.html'
    a.click()
  }

  const handleOpenInTab = () => {
    if (!state.html) return
    const blob = new Blob([state.html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank')
  }

  const isGenerating = state.status === 'initiating' || state.status === 'streaming'
  const isComplete = state.status === 'complete'
  const isError = state.status === 'error'

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4"
      >
        <Link href="/dashboard">
          <motion.div
            whileHover={{ x: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg border border-white/10 hover:border-[#00d9ff]/30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#999]" />
          </motion.div>
        </Link>
        <div>
          <h1 className="text-3xl font-bold mb-1 flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-[#00d9ff]" />
            Create New Presentation
          </h1>
          <p className="text-[#666] text-sm">
            Describe your topic and let Gemini AI generate a beautiful presentation.
          </p>
        </div>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left — Form */}
        <motion.div
          layout
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: isComplete ? 0.5 : 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className={isComplete ? 'lg:opacity-60 pointer-events-none' : ''}
        >
          <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
            <GenerationForm onSubmit={handleSubmit} isLoading={isGenerating} />
          </div>
        </motion.div>

        {/* Right — Progress / Preview / Error */}
        <AnimatePresence mode="wait">
          {isGenerating && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-2xl border border-[#00d9ff]/20 bg-[#00d9ff]/[0.02]"
            >
              <ProgressTracker
                progress={state.progress}
                isStreaming={isGenerating}
                error={state.error || undefined}
              />
            </motion.div>
          )}

          {isComplete && state.html && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: 'backOut' }}
              className="space-y-4"
            >
              {/* Success badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/5 w-fit"
              >
                <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                <span className="text-sm text-[#00ff88] font-medium">Presentation generated!</span>
              </motion.div>

              {/* Preview iframe */}
              <div className="rounded-2xl overflow-hidden border border-white/8 bg-[#111] aspect-video relative group">
                <iframe
                  srcDoc={state.html}
                  className="w-full h-full"
                  title="Presentation Preview"
                  sandbox="allow-scripts"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleOpenInTab}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00d9ff] text-[#0a0a0a] font-semibold text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Full Screen
                  </motion.button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDownload}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00d9ff] text-[#0a0a0a] font-semibold hover:bg-[#00d9ff]/90 transition-colors shadow-lg shadow-[#00d9ff]/20"
                >
                  <Download className="w-4 h-4" />
                  Download HTML
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleOpenInTab}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 hover:border-[#00d9ff]/30 hover:bg-white/5 transition-all font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  Full Screen
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03, rotate: 180 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={reset}
                  transition={{ rotate: { duration: 0.4 } }}
                  className="p-3 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all"
                  title="Generate new presentation"
                >
                  <RefreshCw className="w-4 h-4 text-[#999]" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {isError && (
            <motion.div
              key="error"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5 space-y-4"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <h3 className="font-semibold text-red-400">Generation failed</h3>
              </div>
              <p className="text-sm text-[#666]">{state.error?.message ?? 'An unexpected error occurred.'}</p>
              {state.error?.retryable && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={reset}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#00d9ff]/30 text-[#00d9ff] text-sm font-medium hover:bg-[#00d9ff]/10 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try again
                </motion.button>
              )}
            </motion.div>
          )}

          {/* Placeholder when idle */}
          {state.status === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center min-h-64 gap-4"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-16 h-16 rounded-2xl bg-[#00d9ff]/10 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-[#00d9ff]/60" />
              </motion.div>
              <div>
                <p className="text-[#555] font-medium">Your presentation will appear here</p>
                <p className="text-sm text-[#444] mt-1">Fill in the form and hit Generate</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
