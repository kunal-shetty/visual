'use client'

import { useState, useEffect } from 'react'
import { Presentation } from '@/lib/supabase/types'

export function usePresentations() {
  const [presentations, setPresentations] = useState<Presentation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPresentations()
  }, [])

  const fetchPresentations = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/presentations')
      
      if (!response.ok) {
        throw new Error('Failed to fetch presentations')
      }

      const data = await response.json()
      setPresentations(data.presentations || [])
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    presentations,
    loading,
    error,
    refetch: fetchPresentations,
  }
}
