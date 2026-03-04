import { NextRequest } from 'next/server'
import { getGeminiClient, parseJsonResponse } from '@/lib/gemini'
import { layer1Prompt, layer2Prompt, extractJSON, getFallbackBrief, getFallbackSlides } from '@/lib/prompts'
import { populateSlides } from '@/lib/renderer'
import { PresentationBrief, SlideData } from '@/lib/presentation-types'

export const runtime = 'nodejs'
export const maxDuration = 120

export async function POST(req: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: object) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
      }

      try {
        const body = await req.json()
        const {
          prompt,
          template = 'corporate',
          accentColor = '#8b5cf6',
          slideCount = 8,
          durationPerSlide = 20,
          animationStyle = 'slide',
          layoutDensity = 'balanced',
          contextImageUrls = [],
        } = body

        if (!prompt?.trim()) {
          send({ type: 'error', message: 'Prompt is required' })
          controller.close(); return
        }

        const genAI = getGeminiClient()

        // ── LAYER 1: Prompt Enhancer ──────────────────────────────────
        send({ type: 'layer', layer: 1, status: 'active', message: 'Structuring your idea...' })
        const t1Start = Date.now()

        let brief: PresentationBrief
        let layer1Tokens = 0

        try {
          const model1 = genAI.getGenerativeModel({
            model: 'gemini-2.0-flash',
            generationConfig: { temperature: 0.6, maxOutputTokens: 1200 },
          })
          const l1Result = await model1.generateContent(
            layer1Prompt(prompt, slideCount, template, contextImageUrls.length > 0)
          )
          const l1Text = l1Result.response.text()
          layer1Tokens = l1Result.response.usageMetadata?.totalTokenCount ?? 0
          brief = parseJsonResponse<PresentationBrief>(extractJSON(l1Text))
        } catch (e) {
          console.warn('[Layer 1] Parse error, using fallback:', e)
          brief = getFallbackBrief(prompt, slideCount)
        }

        send({ type: 'layer', layer: 1, status: 'done', tokens: layer1Tokens, brief })

        // ── LAYER 2: Slide Architect ──────────────────────────────────
        send({ type: 'layer', layer: 2, status: 'active', message: 'Designing each slide...' })
        const t2Start = Date.now()

        let slides: SlideData[]
        let layer2Tokens = 0

        try {
          const model2 = genAI.getGenerativeModel({
            model: 'gemini-2.0-flash',
            generationConfig: { temperature: 0.7, maxOutputTokens: 6000 },
          })
          const l2Result = await model2.generateContent(
            layer2Prompt(brief, template, accentColor, contextImageUrls)
          )
          const l2Text = l2Result.response.text()
          layer2Tokens = l2Result.response.usageMetadata?.totalTokenCount ?? 0
          slides = parseJsonResponse<SlideData[]>(extractJSON(l2Text))
        } catch (e) {
          console.warn('[Layer 2] Parse error, using fallback:', e)
          slides = getFallbackSlides(brief)
        }

        send({ type: 'layer', layer: 2, status: 'done', tokens: layer2Tokens, slides })

        // ── LAYER 3: Renderer (client-side computation) ───────────────
        send({ type: 'layer', layer: 3, status: 'active', message: 'Rendering HTML presentation...' })

        const html = populateSlides(slides, brief, {
          template, accentColor, slideCount,
          durationPerSlide, animationStyle, layoutDensity,
        })

        const layer3Tokens = Math.floor(html.length / 4)
        const totalTokens = layer1Tokens + layer2Tokens + layer3Tokens

        send({ type: 'layer', layer: 3, status: 'done', tokens: layer3Tokens })
        send({ type: 'done', html, brief, slides, totalTokens })

      } catch (err: any) {
        console.error('[Generate] Fatal error:', err)
        send({ type: 'error', message: err.message || 'Generation failed. Please try again.' })
      } finally {
        controller.close()
      }
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    }
  })
}
