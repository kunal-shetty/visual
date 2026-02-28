'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Download, Share2 } from 'lucide-react'
import Link from 'next/link'

interface PresentationViewProps {
  params: {
    id: string
  }
}

export default function PresentationViewPage({ params }: PresentationViewProps) {
  const [htmlContent, setHtmlContent] = useState<string>('')
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // In production, fetch presentation from Supabase
    // Mock data for demo
    setHtmlContent(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Presentation</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #0a0a0a;
      color: #fafafa;
    }
    .slide {
      width: 100vw;
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 60px;
      background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
    }
    h1 { font-size: 4rem; color: #00d9ff; margin-bottom: 20px; }
    p { font-size: 1.5rem; color: #999999; }
  </style>
</head>
<body>
  <div class="slide"><h1>Slide 1</h1><p>Your presentation content</p></div>
  <div class="slide"><h1>Slide 2</h1><p>Another slide</p></div>
  <div class="slide"><h1>Slide 3</h1><p>Final slide</p></div>
</body>
</html>`)
    setIsLoading(false)
  }, [params.id])

  const handleDownload = () => {
    if (!htmlContent) return
    
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent))
    element.setAttribute('download', `presentation-${params.id}.html`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-8 bg-card rounded w-1/4 animate-pulse" />
        <div className="w-full aspect-video bg-card rounded-lg animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:bg-card transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Link>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors font-medium"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:bg-card transition-colors">
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
      </div>

      {/* Viewer */}
      <div className="relative w-full bg-black rounded-lg overflow-hidden border border-border/50">
        {htmlContent && (
          <div className="w-full aspect-video">
            <iframe
              srcDoc={htmlContent}
              className="w-full h-full border-none"
              title="Presentation viewer"
              sandbox="allow-same-origin"
            />
          </div>
        )}

        {/* Controls - Bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/80 backdrop-blur px-6 py-3 rounded-full">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-sm font-medium min-w-[60px] text-center">
            Slide {currentSlide + 1}
          </span>
          
          <button
            onClick={() => setCurrentSlide(currentSlide + 1)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-lg border border-border/50 bg-card/50">
          <p className="text-xs text-muted-foreground mb-1">Slides</p>
          <p className="text-2xl font-bold text-accent">3</p>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50">
          <p className="text-xs text-muted-foreground mb-1">Theme</p>
          <p className="text-2xl font-bold text-accent capitalize">Dark</p>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50">
          <p className="text-xs text-muted-foreground mb-1">Created</p>
          <p className="text-lg font-bold text-accent">Today</p>
        </div>
      </div>
    </div>
  )
}
