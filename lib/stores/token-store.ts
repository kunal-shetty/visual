'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TokenUsage } from '@/lib/types'
import { COST_PER_1K_TOKENS, PLAN_LIMIT } from '@/lib/types'

interface TokenState {
  usageHistory: TokenUsage[]
  addUsage: (presentationId: string, tokens: number) => void
  getMonthlyUsage: () => number
  getMonthlyCost: () => number
  getLifetimeUsage: () => number
  getRecentUsage: (count: number) => TokenUsage[]
  getRemainingTokens: () => number
}

export const useTokenStore = create<TokenState>()(
  persist(
    (set, get) => ({
      usageHistory: [],
      addUsage: (presentationId, tokens) => {
        const entry: TokenUsage = {
          id: `tok_${Date.now()}`,
          presentationId,
          tokens,
          cost: (tokens / 1000) * COST_PER_1K_TOKENS,
          createdAt: new Date().toISOString(),
        }
        set((s) => ({ usageHistory: [entry, ...s.usageHistory] }))
      },
      getMonthlyUsage: () => {
        const now = new Date()
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        return get()
          .usageHistory.filter((u) => new Date(u.createdAt) >= startOfMonth)
          .reduce((sum, u) => sum + u.tokens, 0)
      },
      getMonthlyCost: () => {
        return (get().getMonthlyUsage() / 1000) * COST_PER_1K_TOKENS
      },
      getLifetimeUsage: () => {
        return get().usageHistory.reduce((sum, u) => sum + u.tokens, 0)
      },
      getRecentUsage: (count) => {
        return get().usageHistory.slice(0, count)
      },
      getRemainingTokens: () => {
        return Math.max(0, PLAN_LIMIT - get().getMonthlyUsage())
      },
    }),
    { name: 'visual-tokens' }
  )
)
