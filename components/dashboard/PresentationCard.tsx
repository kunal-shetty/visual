'use client'

import { useRouter } from 'next/navigation'
import { usePresentationStore } from '@/lib/stores/presentation-store'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { MoreHorizontal, Eye, Copy, Trash2, Presentation } from 'lucide-react'
import type { Presentation as PresentationType } from '@/lib/types'
import { toast } from 'sonner'

interface PresentationCardProps {
  presentation: PresentationType
}

export function PresentationCard({ presentation }: PresentationCardProps) {
  const router = useRouter()
  const deletePresentation = usePresentationStore((s) => s.deletePresentation)
  const duplicatePresentation = usePresentationStore((s) => s.duplicatePresentation)

  const formattedDate = new Date(presentation.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/20">
      {/* Preview thumbnail */}
      <div className="mb-3 aspect-video overflow-hidden rounded-md border border-border bg-muted">
        <iframe
          srcDoc={presentation.html}
          className="h-full w-full pointer-events-none"
          sandbox=""
          title={`Preview of ${presentation.title}`}
          tabIndex={-1}
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Presentation className="h-4 w-4 shrink-0 text-primary" />
            <h3 className="truncate text-sm font-medium text-foreground">
              {presentation.title}
            </h3>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Actions"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem
                className="gap-2"
                onClick={() => router.push(`/dashboard?view=${presentation.id}`)}
              >
                <Eye className="h-4 w-4" />
                View
              </DropdownMenuItem>
              <DropdownMenuItem
                className="gap-2"
                onClick={() => {
                  duplicatePresentation(presentation.id)
                  toast.success('Presentation duplicated')
                }}
              >
                <Copy className="h-4 w-4" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem
                className="gap-2 text-destructive focus:text-destructive"
                onClick={() => {
                  deletePresentation(presentation.id)
                  toast.success('Presentation deleted')
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{formattedDate}</span>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
            {presentation.tokenCount.toLocaleString()} tokens
          </Badge>
        </div>
      </div>

      {/* Clickable overlay */}
      <button
        className="absolute inset-0 z-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => router.push(`/dashboard?view=${presentation.id}`)}
        aria-label={`View ${presentation.title}`}
      />
    </div>
  )
}
