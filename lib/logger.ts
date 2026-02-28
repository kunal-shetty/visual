/**
 * Logger utility for consistent logging across the application
 * Prefixes all logs with [v0] for easy filtering and identification
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogContext {
  timestamp: string
  level: LogLevel
  message: string
  context?: Record<string, any>
  error?: Error
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development'

  private formatContext(context: LogContext): string {
    const { timestamp, level, message, context: ctx, error } = context

    let output = `[v0] [${timestamp}] [${level.toUpperCase()}] ${message}`

    if (ctx && Object.keys(ctx).length > 0) {
      output += ` ${JSON.stringify(ctx)}`
    }

    if (error) {
      output += `\nError: ${error.message}\n${error.stack}`
    }

    return output
  }

  private log(level: LogLevel, message: string, context?: Record<string, any>, error?: Error): void {
    const timestamp = new Date().toISOString()
    const logEntry: LogContext = {
      timestamp,
      level,
      message,
      context,
      error,
    }

    const formatted = this.formatContext(logEntry)

    // Console output
    switch (level) {
      case 'debug':
        if (this.isDevelopment) console.debug(formatted)
        break
      case 'info':
        console.info(formatted)
        break
      case 'warn':
        console.warn(formatted)
        break
      case 'error':
        console.error(formatted)
        break
    }

    // In production, you could send logs to a service like Sentry or LogRocket
    // if (!this.isDevelopment) {
    //   this.sendToService(logEntry)
    // }
  }

  debug(message: string, context?: Record<string, any>): void {
    this.log('debug', message, context)
  }

  info(message: string, context?: Record<string, any>): void {
    this.log('info', message, context)
  }

  warn(message: string, context?: Record<string, any>): void {
    this.log('warn', message, context)
  }

  error(message: string, error?: Error, context?: Record<string, any>): void {
    this.log('error', message, context, error)
  }

  /**
   * Logs API request details
   */
  logApiRequest(method: string, url: string, context?: Record<string, any>): void {
    this.info(`API Request: ${method} ${url}`, context)
  }

  /**
   * Logs API response details
   */
  logApiResponse(status: number, duration: number, context?: Record<string, any>): void {
    this.info(`API Response: ${status} (${duration}ms)`, context)
  }

  /**
   * Logs generation stage completion
   */
  logGenerationStage(stage: string, duration: number, context?: Record<string, any>): void {
    this.info(`Generation Stage: ${stage} completed in ${duration}ms`, context)
  }

  /**
   * Logs an event
   */
  logEvent(eventName: string, context?: Record<string, any>): void {
    this.info(`Event: ${eventName}`, context)
  }
}

// Export singleton instance
export const logger = new Logger()

// Export for Node.js environments
if (typeof globalThis !== 'undefined') {
  ;(globalThis as any).__logger = logger
}
