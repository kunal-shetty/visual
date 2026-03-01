'use client'

import { useState, useMemo } from 'react'
import { usePresentationStore } from '@/lib/stores/presentation-store'
import { PresentationCard } from './PresentationCard'
import { Input } from '@/components/ui/input'
import { Search, FolderOpen } from 'lucide-react'

export function HistoryPanel() {
  const presentations = usePresentationStore((s) => s.presentations)
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return presentations
    const q = search.toLowerCase()
    return presentations.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.prompt.toLowerCase().includes(q)
    )
  }, [presentations, search])

  return (
    <div className="flex flex-1 flex-col p-4 lg:p-6">
      {/* Search */}
      <div className="mb-6 flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search presentations..."
            className="h-9 pl-9 text-sm"
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length} presentation{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
            <FolderOpen className="h-7 w-7 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {presentations.length === 0
                ? 'No presentations yet'
                : 'No results found'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {presentations.length === 0
                ? 'Generate your first presentation to get started.'
                : 'Try a different search term.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <PresentationCard key={p.id} presentation={p} />
          ))}
        </div>
      )}
    </div>
  )
}
