'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { GenerationConfig, GenerationProgress, GenerationStage, GenerationError, ErrorSeverity } from '@/lib/types/index'

export interface GenerationState {
  generationId: string | null
  status: 'idle' | 'initiating' | 'streaming' | 'complete' | 'error'
  progress: GenerationProgress
  html: string | null
  error: GenerationError | null
  retryCount: number
}

export function useGeneration() {
  const [state, setState] = useState<GenerationState>({
    generationId: null,
    status: 'idle',
    progress: {
      stage: GenerationStage.ENHANCING,
      percentage: 0,
      messages: [],
    },
    html: null,
    error: null,
    retryCount: 0,
  })
  
  const eventSourceRef = useRef<EventSource | null>(null)

  const startGeneration = useCallback(async (config: GenerationConfig) => {
    setState((prev) => ({
      ...prev,
      status: 'initiating',
      error: null,
      retryCount: 0,
      progress: {
        ...prev.progress,
        messages: ['Validating input...'],
      },
    }))

    try {
      console.log('[v0] Initiating generation with config:', config)
      
      const response = await fetch('/api/generation/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to initiate generation')
      }

      const { generationId, streamUrl } = await response.json()

      console.log('[v0] Generation initiated:', { generationId, streamUrl })

      setState((prev) => ({
        ...prev,
        generationId,
        status: 'streaming',
        progress: {
          ...prev.progress,
          messages: ['Connected to generation pipeline...'],
        },
      }))

      // Start streaming
      streamGeneration(generationId, streamUrl)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      console.error('[v0] Generation initiation error:', errorMessage)
      
      setState((prev) => ({
        ...prev,
        status: 'error',
        error: {
          code: 'INITIATION_FAILED',
          message: errorMessage,
          severity: ErrorSeverity.HIGH,
          retryable: true,
          stage: GenerationStage.ENHANCING,
          timestamp: Date.now(),
        },
      }))
    }
  }, [])

  const streamGeneration = useCallback((generationId: string, streamUrl: string) => {
    const eventSource = new EventSource(streamUrl)
    eventSourceRef.current = eventSource

    eventSource.addEventListener('stage_start', (event: any) => {
      const data = JSON.parse(event.data)
      console.log('[v0] Stage started:', data.stage)
      
      setState((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          stage: data.stage as GenerationStage,
          messages: [...prev.progress.messages, `Starting ${data.stage}...`],
        },
      }))
    })

    eventSource.addEventListener('stage_progress', (event: any) => {
      const data = JSON.parse(event.data)
      console.log('[v0] Progress:', data.progress, '%')
      
      setState((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          percentage: data.progress,
          stage: data.stage as GenerationStage,
        },
      }))
    })

    eventSource.addEventListener('stage_complete', (event: any) => {
      const data = JSON.parse(event.data)
      console.log('[v0] Stage complete:', data.stage)
      
      setState((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          messages: [...prev.progress.messages, `Completed ${data.stage}`],
        },
      }))
    })

    eventSource.addEventListener('generation_complete', (event: any) => {
      const data = JSON.parse(event.data)
      console.log('[v0] Generation complete')
      
      setState((prev) => ({
        ...prev,
        status: 'complete',
        html: data.html,
        progress: {
          ...prev.progress,
          stage: GenerationStage.COMPLETE,
          percentage: 100,
          messages: [...prev.progress.messages, 'Presentation generated successfully!'],
        },
      }))
      eventSource.close()
      eventSourceRef.current = null
    })

    eventSource.addEventListener('generation_error', (event: any) => {
      const data = JSON.parse(event.data)
      console.error('[v0] Generation error:', data)
      
      setState((prev) => ({
        ...prev,
        status: 'error',
        error: {
          code: 'GENERATION_FAILED',
          message: data.error,
          severity: ErrorSeverity.HIGH,
          retryable: true,
          stage: prev.progress.stage,
          timestamp: Date.now(),
        },
      }))
      eventSource.close()
      eventSourceRef.current = null
    })

    eventSource.onerror = () => {
      console.error('[v0] EventSource error')
      setState((prev) => ({
        ...prev,
        status: 'error',
        error: {
          code: 'STREAM_ERROR',
          message: 'Connection lost',
          severity: ErrorSeverity.MEDIUM,
          retryable: true,
          stage: prev.progress.stage,
          timestamp: Date.now(),
        },
      }))
      eventSource.close()
      eventSourceRef.current = null
    }
  }, [])

  const cancelGeneration = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
      eventSourceRef.current = null
    }
    setState((prev) => ({
      ...prev,
      status: 'error',
      error: {
        code: 'CANCELLED',
        message: 'Generation cancelled by user',
        severity: ErrorSeverity.LOW,
        retryable: true,
        stage: prev.progress.stage,
        timestamp: Date.now(),
      },
    }))
  }, [])

  const retry = useCallback(() => {
    setState((prev) => ({
      ...prev,
      retryCount: prev.retryCount + 1,
      status: 'idle',
      error: null,
    }))
  }, [])

  const reset = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
      eventSourceRef.current = null
    }
    setState({
      generationId: null,
      status: 'idle',
      progress: {
        stage: GenerationStage.ENHANCING,
        percentage: 0,
        messages: [],
      },
      html: null,
      error: null,
      retryCount: 0,
    })
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close()
      }
    }
  }, [])

  return {
    state,
    startGeneration,
    cancelGeneration,
    retry,
    reset,
  }
}
