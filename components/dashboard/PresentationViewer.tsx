'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePresentationStore } from '@/lib/stores/presentation-store'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  ArrowLeft,
  Download,
  Link2,
  Info,
  X,
} from 'lucide-react'
import { toast } from 'sonner'

interface PresentationViewerProps {
  id: string
}

export function PresentationViewer({ id }: PresentationViewerProps) {
  const router = useRouter()
  const getById = usePresentationStore((s) => s.getById)
  const presentation = getById(id)
  const [showMeta, setShowMeta] = useState(false)

  if (!presentation) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3">
        <p className="text-sm text-muted-foreground">Presentation not found.</p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/dashboard?tab=history')}
        >
          Back to history
        </Button>
      </div>
    )
  }

  const handleDownload = () => {
    const blob = new Blob([presentation.html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${presentation.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Presentation downloaded')
  }

  const handleCopyLink = () => {
    const url = `${window.location.origin}/dashboard?view=${presentation.id}`
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard')
  }

  const formattedDate = new Date(presentation.createdAt).toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="flex flex-1 flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2 lg:px-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => router.push('/dashboard?tab=history')}
            aria-label="Back to history"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-medium text-foreground">
              {presentation.title}
            </h2>
            <p className="text-xs text-muted-foreground">{formattedDate}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={handleDownload}
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={handleCopyLink}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Share</span>
          </Button>
          <Button
            variant={showMeta ? 'secondary' : 'ghost'}
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={() => setShowMeta(!showMeta)}
          >
            {showMeta ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Info className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Details</span>
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1">
        {/* Iframe */}
        <div className="flex-1">
          <iframe
            srcDoc={presentation.html}
            className="h-full w-full"
            sandbox="allow-scripts"
            title={presentation.title}
          />
        </div>

        {/* Metadata Panel */}
        {showMeta && (
          <div className="w-72 shrink-0 border-l border-border p-4 xl:w-80">
            <h3 className="mb-4 text-sm font-medium text-foreground">Details</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Prompt</p>
                <p className="mt-1 text-sm text-foreground leading-relaxed">{presentation.prompt}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Audience</p>
                  <Badge variant="secondary" className="mt-1 capitalize">
                    {presentation.audience}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Tone</p>
                  <Badge variant="secondary" className="mt-1 capitalize">
                    {presentation.tone}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Theme</p>
                  <Badge variant="secondary" className="mt-1 capitalize">
                    {presentation.theme}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Slides</p>
                  <Badge variant="secondary" className="mt-1">
                    {presentation.slideCount}
                  </Badge>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Token Usage</p>
                <p className="mt-1 text-sm font-medium tabular-nums text-foreground">
                  {presentation.tokenCount.toLocaleString()} tokens
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Created</p>
                <p className="mt-1 text-sm text-foreground">{formattedDate}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
