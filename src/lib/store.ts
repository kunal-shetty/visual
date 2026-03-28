'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme, Template, Duration, Presentation } from '@/types'

interface AppStore {
  theme: Theme
  setTheme: (t: Theme) => void
  activePresentation: Presentation | null
  setActivePresentation: (p: Presentation | null) => void
  defaultTemplate: Template
  setDefaultTemplate: (t: Template) => void
  defaultDuration: Duration
  setDefaultDuration: (d: Duration) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      activePresentation: null,
      setActivePresentation: (activePresentation) => set({ activePresentation }),
      defaultTemplate: 'gradient',
      setDefaultTemplate: (defaultTemplate) => set({ defaultTemplate }),
      defaultDuration: 5,
      setDefaultDuration: (defaultDuration) => set({ defaultDuration }),
    }),
    { name: 'visual-store' }
  )
)
