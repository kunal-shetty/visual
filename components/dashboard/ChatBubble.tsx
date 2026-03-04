'use client'

import { motion } from 'framer-motion'
import { Download, Sparkles, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface ChatBubbleProps {
  type: 'user' | 'system'
  content: string
  timestamp?: Date
  image?: string
  metadata?: {
    slides: number
    duration: number
    template: string
    status: 'generating' | 'complete' | 'error'
  }
  onDownload?: () => void
  onCopy?: () => void
  index?: number
}

export function ChatBubble({
  type,
  content,
  timestamp,
  image,
  metadata,
  onDownload,
  onCopy,
  index = 0,
}: ChatBubbleProps) {
  const isUser = type === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className={`flex gap-3 md:gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div
        className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser
            ? 'bg-gradient-to-br from-pink to-purple'
            : 'bg-gradient-to-br from-purple to-orange'
        }`}
      >
        {isUser ? (
          <span className="text-xs font-semibold text-white">U</span>
        ) : (
          <Sparkles className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Message content */}
      <div className={`flex flex-col gap-2 max-w-md md:max-w-lg ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 + 0.05 }}
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-gradient-to-br from-pink/20 to-purple/20 border border-pink/30'
              : 'bg-card border border-border hover:border-pink/50 transition-colors'
          }`}
        >
          <p className="text-sm md:text-base text-foreground leading-relaxed break-words">
            {content}
          </p>
        </motion.div>

        {/* Metadata (for system messages) */}
        {!isUser && metadata && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.15 }}
            className="space-y-3 w-full"
          >
            {/* Preview image */}
            {image && (
              <div className="rounded-lg overflow-hidden border border-border h-32 md:h-48 w-48 md:w-64 bg-muted">
                <Image
                  src={image || '/placeholder.svg?height=200&width=300'}
                  alt="Presentation preview"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Metadata card */}
            <div className="bg-muted/50 rounded-lg border border-border p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Slides</span>
                <span className="text-sm font-semibold text-foreground">
                  {metadata.slides}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Duration</span>
                <span className="text-sm font-semibold text-foreground">
                  {metadata.duration}s
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Template</span>
                <span className="text-sm font-semibold text-foreground capitalize">
                  {metadata.template}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            {metadata.status === 'complete' && (
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={onCopy}
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </Button>
                <Button
                  size="sm"
                  className="flex-1 gap-2 bg-gradient-to-r from-pink to-purple hover:from-pink/90 hover:to-purple/90"
                  onClick={onDownload}
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {/* Timestamp */}
        {timestamp && (
          <span className="text-xs text-muted-foreground">
            {timestamp.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        )}
      </div>
    </motion.div>
  )
}
