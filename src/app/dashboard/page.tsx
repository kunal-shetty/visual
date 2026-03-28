'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { GenerateModal } from '@/components/dashboard/GenerateModal'
import { PresentationCard } from '@/components/dashboard/PresentationCard'
import { EmptyState } from '@/components/dashboard/EmptyState'
import { StatsBar } from '@/components/dashboard/StatsBar'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import type { Presentation } from '@/types'

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }

export default function DashboardPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([])
  const [loading, setLoading] = useState(true)
  const [showGenerate, setShowGenerate] = useState(false)
  const supabase = createClient()
  const searchParams = useSearchParams()
  const router = useRouter()

  const fetchPresentations = useCallback(async () => {
    const { data } = await supabase
      .from('presentations')
      .select('*')
      .order('updated_at', { ascending: false })
    if (data) setPresentations(data as Presentation[])
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    fetchPresentations()
    if (searchParams.get('generate')) setShowGenerate(true)
  }, [fetchPresentations, searchParams])

  const handleDelete = async (id: string) => {
    await supabase.from('presentations').delete().eq('id', id)
    setPresentations(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold" style={{ color: 'var(--c-text-1)' }}>My Presentations</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--c-text-3)' }}>
            {presentations.length} deck{presentations.length !== 1 ? 's' : ''} in your library
          </p>
        </div>
        <Button onClick={() => setShowGenerate(true)}>
          <Plus size={18} />
          New presentation
        </Button>
      </div>

      
      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-2xl" />)}
        </div>
      ) : presentations.length === 0 ? (
        <EmptyState onGenerate={() => setShowGenerate(true)} />
      ) : (
        <motion.div initial="hidden" animate="visible" variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {presentations.map(p => (
            <motion.div key={p.id} variants={item}>
              <PresentationCard
                presentation={p}
                onDelete={() => handleDelete(p.id)}
                onOpen={() => router.push(`/editor/${p.id}`)}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      <GenerateModal
        open={showGenerate}
        onClose={() => { setShowGenerate(false); router.replace('/dashboard') }}
        onCreated={(p) => { setPresentations(prev => [p, ...prev]); setShowGenerate(false) }}
        initialTopic={searchParams.get('generate') || ''}
      />
    </div>
  )
}
