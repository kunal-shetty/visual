import { NextRequest, NextResponse } from 'next/server'
import { GenerationConfig } from '@/lib/types/index'
import { v4 as uuidv4 } from 'uuid'

/**
 * POST /api/generation/initiate
 * 
 * Initiates a new presentation generation job
 * 
 * Request body:
 * {
 *   topic: string (required, max 500 chars)
 *   audience?: 'executive' | 'student' | 'general' | 'technical'
 *   tone?: 'professional' | 'casual' | 'academic' | 'creative'
 *   duration?: '5-10 min' | '15-20 min' | '30+ min'
 *   theme?: 'dark' | 'light' | 'minimal' | 'corporate'
 *   includeImages?: boolean
 *   imageStyle?: 'photorealistic' | 'illustrated' | 'abstract'
 * }
 * 
 * Response:
 * {
 *   generationId: string
 *   presentationId: string
 *   status: 'initiated'
 *   streamUrl: string
 *   estimatedTokens: number
 *   estimatedCost: string
 *   queuePosition: number
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body: GenerationConfig = await request.json()

    // Validate topic
    if (!body.topic || body.topic.trim().length === 0) {
      return NextResponse.json(
        { 
          error: 'Topic is required',
          code: 'INVALID_TOPIC'
        },
        { status: 400 }
      )
    }

    if (body.topic.length > 500) {
      return NextResponse.json(
        { 
          error: 'Topic must be less than 500 characters',
          code: 'TOPIC_TOO_LONG'
        },
        { status: 400 }
      )
    }

    // Validate enum values
    const validAudiences = ['executive', 'student', 'general', 'technical']
    if (body.audience && !validAudiences.includes(body.audience)) {
      return NextResponse.json(
        { 
          error: 'Invalid audience',
          code: 'INVALID_AUDIENCE'
        },
        { status: 400 }
      )
    }

    const validTones = ['professional', 'casual', 'academic', 'creative']
    if (body.tone && !validTones.includes(body.tone)) {
      return NextResponse.json(
        { 
          error: 'Invalid tone',
          code: 'INVALID_TONE'
        },
        { status: 400 }
      )
    }

    const validThemes = ['dark', 'light', 'minimal', 'corporate']
    if (body.theme && !validThemes.includes(body.theme)) {
      return NextResponse.json(
        { 
          error: 'Invalid theme',
          code: 'INVALID_THEME'
        },
        { status: 400 }
      )
    }

    // Generate unique IDs
    const generationId = uuidv4()
    const presentationId = uuidv4()

    // Estimate tokens based on topic length and settings
    const baseTokens = Math.ceil(body.topic.length / 4) * 1.2
    const contentTokens = 5000 // Estimated for slide generation
    const imageTokens = body.includeImages ? 3000 : 0
    const estimatedTokens = Math.ceil(baseTokens + contentTokens + imageTokens)
    
    // Calculate estimated cost (approximately $0.003 per 1M input tokens)
    const costPerMillion = 0.003
    const estimatedCost = ((estimatedTokens * costPerMillion) / 1_000_000).toFixed(4)

    // Log the initiation
    console.log('[v0] Generation initiated:', {
      generationId,
      presentationId,
      topic: body.topic.substring(0, 50),
      estimatedTokens,
      estimatedCost,
    })

    return NextResponse.json({
      generationId,
      presentationId,
      status: 'initiated',
      streamUrl: `/api/generation/stream?id=${generationId}&topic=${encodeURIComponent(body.topic)}&audience=${body.audience ?? 'general'}&tone=${body.tone ?? 'professional'}&theme=${body.theme ?? 'dark'}`,
      estimatedTokens,
      estimatedCost: `$${estimatedCost}`,
      queuePosition: 0,
    }, { status: 200 })

  } catch (error) {
    console.error('[v0] Generation initiate error:', error)
    
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { 
          error: 'Invalid JSON in request body',
          code: 'INVALID_JSON'
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { 
        error: 'Failed to initiate generation',
        code: 'INTERNAL_ERROR'
      },
      { status: 500 }
    )
  }
}
