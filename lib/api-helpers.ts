import { GenerationConfig } from '@/lib/types'

/**
 * Standard API error response structure
 */
export interface ApiError {
  error: string
  code?: string
  status: number
  details?: Record<string, any>
}

/**
 * Creates a standardized error response
 */
export function createErrorResponse(
  error: string,
  status: number = 500,
  code?: string,
  details?: Record<string, any>
): ApiError {
  return {
    error,
    code,
    status,
    details,
  }
}

/**
 * Validates required environment variables
 */
export function validateEnvVars(requiredVars: string[]): { valid: boolean; missing: string[] } {
  const missing = requiredVars.filter(varName => !process.env[varName])
  return {
    valid: missing.length === 0,
    missing,
  }
}

/**
 * Generates a unique session ID for a generation job
 */
export function generateSessionId(): string {
  return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Generates a unique generation ID
 */
export function generateGenerationId(): string {
  return `gen_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Validates and sanitizes user input
 */
export function sanitizeInput(input: string, maxLength: number = 1000): string {
  return input
    .trim()
    .substring(0, maxLength)
    .replace(/[<>]/g, '')
}

/**
 * Formats SSE (Server-Sent Events) event data
 */
export function formatSSEEvent(eventName: string, data: any): string {
  return `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`
}

/**
 * Calculates estimated tokens for cost prediction
 */
export function calculateEstimatedTokens(config: GenerationConfig): number {
  const topicLength = config.topic.length
  const topicTokens = Math.ceil(topicLength / 4) * 1.2

  const baseTokens = 5000
  const imageTokens = config.includeImages ? 3000 : 0

  const durationMultiplier = 
    config.duration === '30+ min' ? 1.5 :
    config.duration === '5-10 min' ? 0.7 :
    1

  return Math.ceil((topicTokens + baseTokens + imageTokens) * durationMultiplier)
}

/**
 * Calculates estimated cost based on tokens
 */
export function calculateEstimatedCost(tokens: number): number {
  // Approximately $0.003 per 1M tokens
  return (tokens * 0.003) / 1_000_000
}

/**
 * Retry helper for API calls
 */
export async function retryAsync<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | null = null

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delayMs * Math.pow(2, i)))
      }
    }
  }

  throw lastError || new Error('Max retries exceeded')
}

/**
 * Parses SSE stream and calls handlers
 */
export function parseSSEStream(
  stream: ReadableStream<Uint8Array>,
  handlers: {
    onEvent?: (eventName: string, data: any) => void
    onError?: (error: Error) => void
    onComplete?: () => void
  }
): Promise<void> {
  return new Promise((resolve, reject) => {
    const reader = stream.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    const processChunk = async () => {
      try {
        const { done, value } = await reader.read()

        if (done) {
          handlers.onComplete?.()
          resolve()
          return
        }

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')

        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('event:')) {
            const eventName = line.substring(6).trim()
            const dataLine = lines.shift()
            if (dataLine?.startsWith('data:')) {
              const data = JSON.parse(dataLine.substring(5).trim())
              handlers.onEvent?.(eventName, data)
            }
          }
        }

        processChunk()
      } catch (error) {
        handlers.onError?.(error instanceof Error ? error : new Error(String(error)))
        reject(error)
      }
    }

    processChunk()
  })
}
