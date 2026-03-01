'use client'

import { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { ChatWorkspace } from '@/components/dashboard/ChatWorkspace'
import { HistoryPanel } from '@/components/dashboard/HistoryPanel'
import { PresentationViewer } from '@/components/dashboard/PresentationViewer'

function DashboardContent() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab') || 'generate'
  const viewId = searchParams.get('view')

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) return null

  return (
    <DashboardLayout>
      {viewId ? (
        <PresentationViewer id={viewId} />
      ) : tab === 'history' ? (
        <HistoryPanel />
      ) : (
        <ChatWorkspace />
      )}
    </DashboardLayout>
  )
}

export default function DashboardPage() {
  return (
    <Suspense>
      <DashboardContent />
    </Suspense>
  )
}
