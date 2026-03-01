'use client'

import { useRef, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGeneration } from '@/hooks/useGeneration'
import { GenerationProgress } from './GenerationProgress'
import { TokenUsagePanel } from './TokenUsagePanel'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

import { Send, Settings2, Sparkles, User, Bot, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePresentationStore } from '@/lib/stores/presentation-store'

export function ChatWorkspace() {
  const {
    generate,
    isGenerating,
    messages,
    steps,
    config,
    setConfig,
    currentPresentationId,
    phase,
  } = useGeneration()

  const router = useRouter()
  const [prompt, setPrompt] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const getById = usePresentationStore((s) => s.getById)
  const currentPres = currentPresentationId ? getById(currentPresentationId) : null

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, steps])

  const handleSubmit = () => {
    const trimmed = prompt.trim()
    if (!trimmed || isGenerating) return
    setConfig({ prompt: trimmed })
    generate(trimmed)
    setPrompt('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      {/* Left: Chat Area */}
      <div className="flex flex-1 flex-col border-r border-border">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <div className="text-center">
                <h2 className="text-lg font-semibold text-foreground">
                  Generate a Presentation
                </h2>
                <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Describe the presentation you want to create. Include details
                  about the topic, audience, and desired style.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {[
                  'Quarterly business review for stakeholders',
                  'Introduction to machine learning for students',
                  'Product launch pitch deck',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setPrompt(suggestion)
                      textareaRef.current?.focus()
                    }}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex gap-3',
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {msg.role === 'assistant' && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[80%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    )}
                  >
                    <p>{msg.content}</p>
                    {msg.presentationId && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 h-7 gap-1 px-2 text-xs"
                        onClick={() =>
                          router.push(`/dashboard?view=${msg.presentationId}`)
                        }
                      >
                        <ExternalLink className="h-3 w-3" />
                        View presentation
                      </Button>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <User className="h-4 w-4 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-border p-4 lg:px-6">
          <Collapsible open={settingsOpen} onOpenChange={setSettingsOpen}>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Textarea
                  ref={textareaRef}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe the presentation you want to create..."
                  className="min-h-[44px] max-h-[160px] resize-none border-border bg-card text-sm"
                  rows={1}
                  disabled={isGenerating}
                />
              </div>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'h-[44px] w-[44px] shrink-0',
                    settingsOpen && 'bg-accent text-accent-foreground'
                  )}
                  aria-label="Advanced settings"
                >
                  <Settings2 className="h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
              <Button
                size="icon"
                className="h-[44px] w-[44px] shrink-0"
                onClick={handleSubmit}
                disabled={!prompt.trim() || isGenerating}
                aria-label="Send prompt"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <CollapsibleContent className="pt-3">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Audience
                  </label>
                  <Select
                    value={config.audience}
                    onValueChange={(v) =>
                      setConfig({ audience: v as typeof config.audience })
                    }
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="executive">Executive</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Tone
                  </label>
                  <Select
                    value={config.tone}
                    onValueChange={(v) =>
                      setConfig({ tone: v as typeof config.tone })
                    }
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="creative">Creative</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Theme
                  </label>
                  <Select
                    value={config.theme}
                    onValueChange={(v) =>
                      setConfig({ theme: v as typeof config.theme })
                    }
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="minimal">Minimal</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Slides
                  </label>
                  <Select
                    value={String(config.slideCount)}
                    onValueChange={(v) =>
                      setConfig({ slideCount: parseInt(v, 10) })
                    }
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[4, 6, 8, 10].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} slides
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>

      {/* Right: Sidebar */}
      <div className="w-full shrink-0 space-y-4 p-4 lg:w-80 lg:p-6 xl:w-96">
        <TokenUsagePanel />
        <GenerationProgress steps={steps} isGenerating={isGenerating} />

        {/* Live Preview */}
        {phase === 'complete' && currentPres && (
          <div className="rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-4 py-2">
              <span className="text-xs font-medium text-foreground">Preview</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 gap-1 px-2 text-xs"
                onClick={() =>
                  router.push(`/dashboard?view=${currentPresentationId}`)
                }
              >
                <ExternalLink className="h-3 w-3" />
                Open
              </Button>
            </div>
            <div className="aspect-video overflow-hidden">
              <iframe
                srcDoc={currentPres.html}
                className="h-full w-full"
                sandbox="allow-scripts"
                title="Presentation preview"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
