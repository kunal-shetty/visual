'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Presentation } from 'lucide-react'
import { useGeneration } from '@/hooks/useGeneration'
import GenerationForm from '@/components/generation/GenerationForm'
import ProgressTracker from '@/components/generation/ProgressTracker'
import Link from 'next/link'

type Tab = 'generate' | 'history'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('generate')
  const { state, startGeneration, reset } = useGeneration()
  const [presentations, setPresentations] = useState<any[]>([])

  useEffect(() => {
    // Mock history
    setPresentations([
      { id: '1', title: 'AI in 2024' },
      { id: '2', title: 'Web Trends' },
    ])
  }, [])

  const isGenerating =
    state.status === 'initiating' || state.status === 'streaming'

  const isComplete = state.status === 'complete'

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="text-[#00d9ff]" />
          Dashboard
        </h1>
        <p className="text-[#666] text-sm">
          Generate presentations and manage your history
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/10 pb-2">
        {['generate', 'history'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as Tab)}
            className={`px-4 py-2 text-sm rounded-lg transition ${
              activeTab === tab
                ? 'bg-[#00d9ff] text-black'
                : 'text-[#999] hover:text-white'
            }`}
          >
            {tab === 'generate' ? 'Generate' : 'My Presentations'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* GENERATE TAB */}
        {activeTab === 'generate' && (
          <motion.div
            key="generate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Left: Chat Form */}
            <div className="lg:col-span-2 p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <GenerationForm
                onSubmit={startGeneration}
                isLoading={isGenerating}
              />
            </div>

            {/* Right: Preview + Tokens */}
            <div className="space-y-6">

              {/* Token Usage */}
              <div className="p-4 rounded-xl border border-[#00d9ff]/20 bg-[#00d9ff]/5">
                <p className="text-xs text-[#666] mb-1">Tokens Used</p>
                <p className="text-2xl font-bold text-[#00d9ff]">
                  {state.usage?.totalTokens ?? 0}
                </p>
              </div>

              {/* Progress */}
              {isGenerating && (
                <div className="p-4 rounded-xl border border-white/10">
                  <ProgressTracker
                    progress={state.progress}
                    isStreaming={true}
                  />
                </div>
              )}

              {/* Preview */}
              {isComplete && state.html && (
                <div className="rounded-xl overflow-hidden border border-white/10 aspect-video">
                  <iframe
                    srcDoc={state.html}
                    className="w-full h-full"
                    sandbox="allow-scripts"
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {presentations.map((p) => (
              <Link
                key={p.id}
                href={`/dashboard/${p.id}`}
                className="p-6 rounded-xl border border-white/10 hover:border-[#00d9ff]/30 transition"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Presentation className="w-5 h-5 text-[#00d9ff]" />
                  <span className="font-semibold">{p.title}</span>
                </div>
                <p className="text-sm text-[#666]">
                  Click to view presentation
                </p>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}