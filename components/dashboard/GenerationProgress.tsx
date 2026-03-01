'use client'

import type { GenerationStep } from '@/lib/types'
import { Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GenerationProgressProps {
  steps: GenerationStep[]
  isGenerating: boolean
}

export function GenerationProgress({ steps, isGenerating }: GenerationProgressProps) {
  if (!isGenerating && steps.every((s) => s.status === 'pending')) return null

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h3 className="mb-3 text-sm font-medium text-foreground">Generation Progress</h3>
      <div className="space-y-3">
        {steps.map((step) => (
          <div key={step.id} className="flex items-start gap-3">
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
              {step.status === 'complete' ? (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              ) : step.status === 'active' ? (
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              ) : (
                <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  'text-sm font-medium',
                  step.status === 'active'
                    ? 'text-foreground'
                    : step.status === 'complete'
                      ? 'text-muted-foreground'
                      : 'text-muted-foreground/50'
                )}
              >
                {step.label}
              </p>
              <p
                className={cn(
                  'text-xs',
                  step.status === 'active'
                    ? 'text-muted-foreground'
                    : 'text-muted-foreground/40'
                )}
              >
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
