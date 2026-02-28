'use client'

import { useState } from 'react'
import { Download, Copy, Share2, File, FileJson, FileText, Loader2 } from 'lucide-react'
import { downloadHTML, downloadJSON, copyToClipboard, printPresentation } from '@/lib/export-utils'

interface ExportDialogProps {
  isOpen: boolean
  onClose: () => void
  presentationId: string
  html: string
  metadata?: {
    title?: string
    author?: string
    createdAt?: string
  }
}

export default function ExportDialog({
  isOpen,
  onClose,
  presentationId,
  html,
  metadata = {},
}: ExportDialogProps) {
  const [selectedFormat, setSelectedFormat] = useState<'html' | 'json' | 'pdf'>('html')
  const [isExporting, setIsExporting] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  if (!isOpen) return null

  const handleExport = async () => {
    setIsExporting(true)
    try {
      switch (selectedFormat) {
        case 'html':
          downloadHTML(html, `presentation-${presentationId}.html`)
          break
        case 'json':
          downloadJSON(
            {
              id: presentationId,
              html,
              metadata,
              exportedAt: new Date().toISOString(),
            },
            `presentation-${presentationId}.json`
          )
          break
        case 'pdf':
          // PDF export would require external service
          alert('PDF export coming soon')
          break
      }
    } finally {
      setIsExporting(false)
      setTimeout(onClose, 500)
    }
  }

  const handleCopyLink = async () => {
    const shareLink = `${window.location.origin}/presentations/${presentationId}`
    const success = await copyToClipboard(shareLink)
    if (success) {
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    }
  }

  const handlePrint = () => {
    printPresentation(html)
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50 animate-in fade-in zoom-in-95">
        <div className="bg-background border border-border/50 rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-border/50">
            <h2 className="text-xl font-semibold">Export Presentation</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Choose how you'd like to export your presentation
            </p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Format Selection */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Export Format</p>
              
              {[
                { id: 'html', label: 'HTML', description: 'Standalone presentation file', icon: File },
                { id: 'json', label: 'JSON', description: 'With metadata and structure', icon: FileJson },
              ].map(({ id, label, description, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSelectedFormat(id as any)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left ${
                    selectedFormat === id
                      ? 'border-accent bg-accent/10'
                      : 'border-border/50 hover:border-border/70'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <div>
                    <p className="font-medium text-sm">{label}</p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Download {selectedFormat.toUpperCase()}
                  </>
                )}
              </button>

              <button
                onClick={handlePrint}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:bg-card transition-all"
              >
                <FileText className="w-4 h-4" />
                Print
              </button>
            </div>

            {/* Share Section */}
            <div className="space-y-2 pt-4 border-t border-border/50">
              <p className="text-sm font-medium">Share</p>
              <button
                onClick={handleCopyLink}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:bg-card transition-all text-sm"
              >
                <Share2 className="w-4 h-4" />
                {copySuccess ? 'Link copied!' : 'Copy Share Link'}
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border/50 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border/50 hover:bg-card transition-all text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
