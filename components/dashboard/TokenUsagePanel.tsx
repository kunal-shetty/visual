'use client'

import { useTokenStore } from '@/lib/stores/token-store'
import { PLAN_LIMIT, COST_PER_1K_TOKENS } from '@/lib/types'
import { Progress } from '@/components/ui/progress'
import { Coins } from 'lucide-react'

export function TokenUsagePanel() {
  const monthlyUsage = useTokenStore((s) => s.getMonthlyUsage())
  const recentUsage = useTokenStore((s) => s.getRecentUsage(5))
  const percentage = Math.min((monthlyUsage / PLAN_LIMIT) * 100, 100)
  const cost = (monthlyUsage / 1000) * COST_PER_1K_TOKENS

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-3 flex items-center gap-2">
        <Coins className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium text-foreground">Token Usage</h3>
      </div>

      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-2xl font-bold tabular-nums text-foreground">
          {monthlyUsage.toLocaleString()}
        </span>
        <span className="text-xs text-muted-foreground">
          / {(PLAN_LIMIT / 1000).toFixed(0)}k
        </span>
      </div>

      <Progress value={percentage} className="mb-2 h-1.5" />

      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {percentage.toFixed(1)}% used this month
        </span>
        <span className="text-xs font-medium tabular-nums text-foreground">
          ${cost.toFixed(4)}
        </span>
      </div>

      {recentUsage.length > 0 && (
        <div className="border-t border-border pt-3">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Recent</p>
          <div className="space-y-1.5">
            {recentUsage.map((u) => (
              <div key={u.id} className="flex items-center justify-between text-xs">
                <span className="truncate text-muted-foreground">
                  {new Date(u.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
                <span className="tabular-nums text-foreground">
                  {u.tokens.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

