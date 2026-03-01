'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Presentation } from '@/lib/types'

interface PresentationState {
  presentations: Presentation[]
  addPresentation: (p: Presentation) => void
  deletePresentation: (id: string) => void
  duplicatePresentation: (id: string) => void
  getById: (id: string) => Presentation | undefined
}

export const usePresentationStore = create<PresentationState>()(
  persist(
    (set, get) => ({
      presentations: [],
      addPresentation: (p) =>
        set((s) => ({ presentations: [p, ...s.presentations] })),
      deletePresentation: (id) =>
        set((s) => ({
          presentations: s.presentations.filter((p) => p.id !== id),
        })),
      duplicatePresentation: (id) => {
        const original = get().presentations.find((p) => p.id === id)
        if (!original) return
        const copy: Presentation = {
          ...original,
          id: `pres_${Date.now()}`,
          title: `${original.title} (Copy)`,
          createdAt: new Date().toISOString(),
        }
        set((s) => ({ presentations: [copy, ...s.presentations] }))
      },
      getById: (id) => get().presentations.find((p) => p.id === id),
    }),
    { name: 'visual-presentations' }
  )
)
