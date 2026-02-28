import { GenerationConfig } from '@/lib/types'

/**
 * Validates a GenerationConfig object
 * Returns object with valid flag and error message if invalid
 */
export function validateGenerationConfig(config: GenerationConfig): {
  valid: boolean
  error?: string
} {
  // Validate topic
  if (!config.topic) {
    return { valid: false, error: 'Topic is required' }
  }

  if (typeof config.topic !== 'string') {
    return { valid: false, error: 'Topic must be a string' }
  }

  const trimmedTopic = config.topic.trim()
  if (trimmedTopic.length === 0) {
    return { valid: false, error: 'Topic cannot be empty' }
  }

  if (trimmedTopic.length > 500) {
    return { valid: false, error: 'Topic must be less than 500 characters' }
  }

  // Validate audience
  const validAudiences = ['executive', 'student', 'general', 'technical']
  if (config.audience && !validAudiences.includes(config.audience)) {
    return { valid: false, error: `Invalid audience. Must be one of: ${validAudiences.join(', ')}` }
  }

  // Validate tone
  const validTones = ['professional', 'casual', 'academic', 'creative']
  if (config.tone && !validTones.includes(config.tone)) {
    return { valid: false, error: `Invalid tone. Must be one of: ${validTones.join(', ')}` }
  }

  // Validate duration
  const validDurations = ['5-10 min', '15-20 min', '30+ min']
  if (config.duration && !validDurations.includes(config.duration)) {
    return { valid: false, error: `Invalid duration. Must be one of: ${validDurations.join(', ')}` }
  }

  // Validate theme
  const validThemes = ['dark', 'light', 'minimal', 'corporate']
  if (config.theme && !validThemes.includes(config.theme)) {
    return { valid: false, error: `Invalid theme. Must be one of: ${validThemes.join(', ')}` }
  }

  // Validate image style
  const validImageStyles = ['photorealistic', 'illustrated', 'abstract', 'infographic']
  if (config.imageStyle && !validImageStyles.includes(config.imageStyle)) {
    return { valid: false, error: `Invalid image style. Must be one of: ${validImageStyles.join(', ')}` }
  }

  // Validate includeImages is boolean
  if (config.includeImages !== undefined && typeof config.includeImages !== 'boolean') {
    return { valid: false, error: 'includeImages must be a boolean' }
  }

  return { valid: true }
}

/**
 * Estimates token count based on topic length and configuration
 */
export function estimateTokens(config: GenerationConfig): number {
  // Base tokens from topic length (4 characters ≈ 1 token)
  const topicTokens = Math.ceil(config.topic.length / 4) * 1.2

  // Base content generation tokens
  const contentTokens = 5000

  // Image tokens if enabled
  const imageTokens = config.includeImages ? 3000 : 0

  // Duration multiplier
  const durationMultiplier = config.duration === '30+ min' ? 1.5 : config.duration === '5-10 min' ? 0.7 : 1

  return Math.ceil((topicTokens + contentTokens + imageTokens) * durationMultiplier)
}

/**
 * Calculates estimated cost based on token count
 * Approximately $0.003 per 1M input tokens (Gemini 2.0 pricing)
 */
export function calculateEstimatedCost(tokens: number): string {
  const costPerMillion = 0.003
  const cost = (tokens * costPerMillion) / 1_000_000
  return `$${cost.toFixed(4)}`
}

/**
 * Formats a date to a readable string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Formats a duration in milliseconds to a human-readable string
 */
export function formatDuration(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`
  } else {
    return `${seconds}s`
  }
}

/**
 * Truncates text to a maximum length
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}
