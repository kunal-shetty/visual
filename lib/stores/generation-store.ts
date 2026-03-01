'use client'

import { create } from 'zustand'
import type { ChatMessage, GenerationConfig, GenerationStep } from '@/lib/types'
import { GENERATION_STEPS } from '@/lib/types'

type GenerationPhase = 'idle' | 'generating' | 'complete' | 'error'

interface GenerationState {
  phase: GenerationPhase
  messages: ChatMessage[]
  steps: GenerationStep[]
  config: GenerationConfig
  currentPresentationId: string | null
  error: string | null

  setPhase: (phase: GenerationPhase) => void
  addMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void
  updateStepStatus: (stepId: string, status: GenerationStep['status']) => void
  setConfig: (config: Partial<GenerationConfig>) => void
  setCurrentPresentationId: (id: string | null) => void
  setError: (error: string | null) => void
  resetGeneration: () => void
  resetSteps: () => void
}

const defaultConfig: GenerationConfig = {
  prompt: '',
  audience: 'general',
  tone: 'professional',
  theme: 'dark',
  slideCount: 8,
}

export const useGenerationStore = create<GenerationState>()((set) => ({
  phase: 'idle',
  messages: [],
  steps: GENERATION_STEPS.map((s) => ({ ...s, status: 'pending' as const })),
  config: defaultConfig,
  currentPresentationId: null,
  error: null,

  setPhase: (phase) => set({ phase }),
  addMessage: (msg) =>
    set((s) => ({
      messages: [
        ...s.messages,
        { ...msg, id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, timestamp: new Date().toISOString() },
      ],
    })),
  updateStepStatus: (stepId, status) =>
    set((s) => ({
      steps: s.steps.map((step) =>
        step.id === stepId ? { ...step, status } : step
      ),
    })),
  setConfig: (config) =>
    set((s) => ({ config: { ...s.config, ...config } })),
  setCurrentPresentationId: (id) => set({ currentPresentationId: id }),
  setError: (error) => set({ error }),
  resetGeneration: () =>
    set({
      phase: 'idle',
      steps: GENERATION_STEPS.map((s) => ({ ...s, status: 'pending' as const })),
      currentPresentationId: null,
      error: null,
    }),
  resetSteps: () =>
    set({
      steps: GENERATION_STEPS.map((s) => ({ ...s, status: 'pending' as const })),
    }),
}))
