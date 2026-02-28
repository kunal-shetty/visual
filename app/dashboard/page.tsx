'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Presentation, Plus, MoreVertical, Trash2, Copy } from 'lucide-react'

interface PresentationItem {
  id: string
  title: string
  topic: string
  created_at: string
  theme: string
}

export default function DashboardPage() {
  const [presentations, setPresentations] = useState<PresentationItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Mock data - In production, this would fetch from Supabase
    const mockPresentations: PresentationItem[] = [
      {
        id: '1',
        title: 'AI in 2024',
        topic: 'The future of artificial intelligence',
        created_at: new Date().toISOString(),
        theme: 'dark',
      },
      {
        id: '2',
        title: 'Web Development Trends',
        topic: 'Latest trends in modern web development',
        created_at: new Date(Date.now() - 86400000).toISOString(),
        theme: 'light',
      },
    ]
    setPresentations(mockPresentations)
    setIsLoading(false)
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Presentations</h1>
          <p className="text-muted-foreground">Create and manage your AI-generated presentations</p>
        </div>
        <Link
          href="/dashboard/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          Create New
        </Link>
      </div>

      {/* Empty State */}
      {presentations.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
            <Presentation className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No presentations yet</h3>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Get started by creating your first AI-generated presentation. It only takes a few clicks!
          </p>
          <Link
            href="/dashboard/new"
            className="px-6 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
          >
            Create Your First Presentation
          </Link>
        </div>
      )}

      {/* Presentations Grid */}
      {presentations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {presentations.map((presentation) => (
            <div
              key={presentation.id}
              className="group p-4 rounded-lg border border-border/50 hover:border-accent/30 transition-colors hover:bg-card/50"
            >
              {/* Thumbnail Placeholder */}
              <div className="w-full h-32 mb-4 rounded-lg bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center border border-border/50">
                <Presentation className="w-8 h-8 text-accent/50" />
              </div>

              {/* Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold truncate group-hover:text-accent transition-colors">
                    {presentation.title}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate">{presentation.topic}</p>
                </div>

                <p className="text-xs text-muted-foreground">
                  Created on {formatDate(presentation.created_at)}
                </p>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Link
                    href={`/dashboard/${presentation.id}`}
                    className="flex-1 px-3 py-2 rounded-lg border border-border/50 text-sm hover:bg-card transition-colors text-center"
                  >
                    View
                  </Link>
                  <button className="px-3 py-2 rounded-lg border border-border/50 hover:bg-card transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="px-3 py-2 rounded-lg border border-destructive/20 hover:bg-destructive/10 transition-colors">
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="p-4 rounded-lg border border-border/50 animate-pulse"
            >
              <div className="w-full h-32 mb-4 rounded-lg bg-card" />
              <div className="space-y-2">
                <div className="h-4 bg-card rounded w-3/4" />
                <div className="h-3 bg-card rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
