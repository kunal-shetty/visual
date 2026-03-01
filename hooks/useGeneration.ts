'use client'

import { useCallback } from 'react'
import { useGenerationStore } from '@/lib/stores/generation-store'
import { usePresentationStore } from '@/lib/stores/presentation-store'
import { useTokenStore } from '@/lib/stores/token-store'
import type { GenerationConfig } from '@/lib/types'

export function useGeneration() {
  const {
    phase,
    messages,
    steps,
    config,
    currentPresentationId,
    error,
    setPhase,
    addMessage,
    updateStepStatus,
    setConfig,
    setCurrentPresentationId,
    setError,
    resetSteps,
  } = useGenerationStore()

  const addPresentation = usePresentationStore((s) => s.addPresentation)
  const addUsage = useTokenStore((s) => s.addUsage)

  const generate = useCallback(
    async (promptOverride?: string) => {
      const prompt = promptOverride || config.prompt
      if (!prompt.trim()) return

      setPhase('generating')
      setError(null)
      resetSteps()

      addMessage({ role: 'user', content: prompt })

      try {
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt,
            audience: config.audience,
            tone: config.tone,
            theme: config.theme,
            slideCount: config.slideCount,
          } satisfies GenerationConfig),
        })

        if (!res.ok) {
          throw new Error('Generation failed')
        }

        const reader = res.body?.getReader()
        if (!reader) throw new Error('No response stream')

        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n\n')
          buffer = lines.pop() || ''

          for (const block of lines) {
            const eventMatch = block.match(/^event: (.+)$/m)
            const dataMatch = block.match(/^data: (.+)$/m)
            if (!eventMatch || !dataMatch) continue

            const event = eventMatch[1]
            const data = JSON.parse(dataMatch[1])

            if (event === 'step') {
              updateStepStatus(data.stepId, data.status)
            }

            if (event === 'complete') {
              const pres = {
                id: data.presentationId,
                title: data.title,
                prompt: data.prompt,
                html: data.html,
                createdAt: new Date().toISOString(),
                tokenCount: data.tokenCount,
                audience: data.audience,
                tone: data.tone,
                theme: data.theme,
                slideCount: data.slideCount,
              }

              addPresentation(pres)
              addUsage(pres.id, pres.tokenCount)
              setCurrentPresentationId(pres.id)

              addMessage({
                role: 'assistant',
                content: `Generated "${pres.title}" with ${pres.slideCount} slides. Used ${pres.tokenCount.toLocaleString()} tokens.`,
                presentationId: pres.id,
              })

              setPhase('complete')
            }
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        setError(message)
        setPhase('error')
        addMessage({
          role: 'assistant',
          content: `Generation failed: ${message}. Please try again.`,
        })
      }
    },
    [
      config,
      setPhase,
      setError,
      resetSteps,
      addMessage,
      updateStepStatus,
      addPresentation,
      addUsage,
      setCurrentPresentationId,
    ]
  )

  return {
    generate,
    phase,
    messages,
    steps,
    config,
    currentPresentationId,
    error,
    setConfig,
    isGenerating: phase === 'generating',
  }
}
