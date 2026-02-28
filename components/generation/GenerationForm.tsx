'use client'

import { useState } from 'react'
import { GenerationConfig, GenerationFormProps } from '@/lib/types'
import { validateGenerationConfig } from '@/lib/validators'
import { Sparkles, AlertCircle } from 'lucide-react'

export default function GenerationForm({ onSubmit, isLoading }: GenerationFormProps) {
  const [config, setConfig] = useState<GenerationConfig>({
    topic: '',
    audience: 'general',
    tone: 'professional',
    duration: '15-20 min',
    theme: 'dark',
    includeImages: true,
    imageStyle: 'photorealistic',
  })
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError(null)
    
    // Validate config
    const validation = validateGenerationConfig(config)
    if (!validation.valid) {
      setValidationError(validation.error || 'Invalid configuration')
      return
    }
    
    console.log('[v0] Submitting form with validated config:', config)
    await onSubmit(config)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Error Alert */}
      {validationError && (
        <div className="p-3 rounded-lg border border-red-500/50 bg-red-500/10 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600 dark:text-red-400">{validationError}</p>
        </div>
      )}

      {/* Topic Input */}
      <div>
        <label htmlFor="topic" className="block text-sm font-medium mb-2">
          What's your presentation topic?
        </label>
        <textarea
          id="topic"
          value={config.topic}
          onChange={(e) => setConfig({ ...config, topic: e.target.value })}
          placeholder="E.g., The future of artificial intelligence and its impact on society..."
          className="w-full px-4 py-3 rounded-lg border border-border/50 bg-card focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
          rows={4}
          disabled={isLoading}
        />
        <p className="text-xs text-muted-foreground mt-1">
          {config.topic.length}/500 characters
        </p>
      </div>

      {/* Audience Selection */}
      <div>
        <label className="block text-sm font-medium mb-2">Target Audience</label>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {(['executive', 'student', 'general', 'technical'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setConfig({ ...config, audience: option })}
              disabled={isLoading}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors capitalize ${
                config.audience === option
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border/50 hover:border-accent/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Tone Selection */}
      <div>
        <label className="block text-sm font-medium mb-2">Tone</label>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {(['professional', 'casual', 'academic', 'creative'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setConfig({ ...config, tone: option })}
              disabled={isLoading}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors capitalize ${
                config.tone === option
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border/50 hover:border-accent/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Duration Selection - Desktop only */}
      <div className="hidden md:block">
        <label className="block text-sm font-medium mb-2">Presentation Duration</label>
        <div className="grid grid-cols-3 gap-2">
          {(['5-10 min', '15-20 min', '30+ min'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setConfig({ ...config, duration: option })}
              disabled={isLoading}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                config.duration === option
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border/50 hover:border-accent/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Selection */}
      <div>
        <label className="block text-sm font-medium mb-2">Theme</label>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {(['dark', 'light', 'minimal', 'corporate'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setConfig({ ...config, theme: option })}
              disabled={isLoading}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors capitalize ${
                config.theme === option
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border/50 hover:border-accent/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Image Settings */}
      <div className="p-4 rounded-lg border border-border/50 bg-card/50">
        <label className="flex items-center gap-2 mb-3 cursor-pointer">
          <input
            type="checkbox"
            checked={config.includeImages}
            onChange={(e) => setConfig({ ...config, includeImages: e.target.checked })}
            disabled={isLoading}
            className="w-4 h-4 rounded border-border/50 cursor-pointer"
          />
          <span className="text-sm font-medium">Include AI-generated images</span>
        </label>

        {config.includeImages && (
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">Image Style</label>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {(['photorealistic', 'illustrated', 'abstract', 'infographic'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setConfig({ ...config, imageStyle: option })}
                  disabled={isLoading}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors capitalize ${
                    config.imageStyle === option
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border/50 hover:border-accent/30'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !config.topic.trim()}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <Sparkles className="w-5 h-5" />
        {isLoading ? 'Generating...' : 'Generate Presentation'}
      </button>

      {/* Info Text */}
      <p className="text-xs text-muted-foreground text-center">
        Your presentation will be generated in under 60 seconds
      </p>
    </form>
  )
}
