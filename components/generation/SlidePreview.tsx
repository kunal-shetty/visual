'use client'

import { SlidePreviewProps } from '@/lib/types'
import { Presentation } from 'lucide-react'

export default function SlidePreview({
  slide,
  imageUrl,
  theme = 'dark',
}: SlidePreviewProps) {
  const themeConfig = {
    dark: {
      bg: '#0a0a0a',
      text: '#fafafa',
      accent: '#00d9ff',
    },
    light: {
      bg: '#ffffff',
      text: '#1a1a1a',
      accent: '#0066cc',
    },
    minimal: {
      bg: '#fafafa',
      text: '#000000',
      accent: '#000000',
    },
    corporate: {
      bg: '#ffffff',
      text: '#003d82',
      accent: '#ffa500',
    },
  }

  const config = themeConfig[theme as keyof typeof themeConfig] || themeConfig.dark

  const renderSlideContent = () => {
    switch (slide.type) {
      case 'title':
        return (
          <div className="text-center space-y-4">
            <h1 style={{ color: config.accent }} className="text-4xl font-bold">
              {slide.heading}
            </h1>
            {slide.subheading && (
              <h2 style={{ color: config.text }} className="text-2xl opacity-80">
                {slide.subheading}
              </h2>
            )}
          </div>
        )

      case 'content':
        return (
          <div className="space-y-6 text-left">
            <h2 style={{ color: config.accent }} className="text-3xl font-bold">
              {slide.heading}
            </h2>
            {slide.bullets.length > 0 && (
              <ul className="space-y-3">
                {slide.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span style={{ color: config.accent }} className="text-xl">•</span>
                    <span style={{ color: config.text }} className="text-lg">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )

      case 'image-focus':
        return (
          <div className="space-y-4">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={slide.heading}
                className="w-full h-64 object-cover rounded-lg"
              />
            ) : (
              <div
                style={{
                  backgroundColor: config.accent,
                  opacity: 0.1,
                }}
                className="w-full h-64 rounded-lg flex items-center justify-center"
              >
                <Presentation className="w-12 h-12" />
              </div>
            )}
            <h2 style={{ color: config.accent }} className="text-2xl font-bold">
              {slide.heading}
            </h2>
          </div>
        )

      case 'quote':
        return (
          <div className="text-center space-y-4 py-8">
            <blockquote style={{ color: config.accent }} className="text-3xl font-bold italic">
              "{slide.heading}"
            </blockquote>
            {slide.subheading && (
              <p style={{ color: config.text }} className="text-lg opacity-70">
                — {slide.subheading}
              </p>
            )}
          </div>
        )

      default:
        return (
          <div className="text-center">
            <h2 style={{ color: config.accent }} className="text-3xl font-bold">
              {slide.heading}
            </h2>
          </div>
        )
    }
  }

  return (
    <div
      style={{
        backgroundColor: config.bg,
        color: config.text,
      }}
      className="rounded-lg border border-border/50 overflow-hidden aspect-video flex items-center justify-center p-8 animate-in fade-in"
    >
      <div className="w-full max-w-2xl">
        {renderSlideContent()}
      </div>
    </div>
  )
}
