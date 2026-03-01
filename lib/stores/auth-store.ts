'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/lib/types'

const MOCK_USER: User = {
  id: 'user_mock_001',
  name: 'Alex Morgan',
  email: 'alex.morgan@visual.app',
  avatarUrl: '/placeholder.svg?height=40&width=40',
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: () => set({ user: MOCK_USER, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'visual-auth' }
  )
)

