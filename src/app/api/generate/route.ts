import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { durationToSlides } from '@/lib/utils'
import type { Duration, Template, Slide } from '@/types'

function buildPrompt(topic: string, slideCount: number): string {
  return `You are an expert presentation designer. Create a ${slideCount}-slide presentation about: "${topic}".

Return ONLY valid JSON array of slides. Each slide must have a "type" and "order" field.
Types: title, content, image, chart, quote, summary

Rules:
- First slide: type "title" with heading and subheading
- Last slide: type "summary" with key points
- Mix types creatively
- Make content professional and insightful
- Keep points concise (max 8 words each)

JSON schema per type:
- title: {type, order, heading, subheading}
- content: {type, order, heading, points: string[]}
- quote: {type, order, quote, author}
- chart: {type, order, heading, chartType: "bar"|"pie"|"line", chartData: {labels: string[], datasets: [{label: string, data: number[]}]}}
- image: {type, order, heading, caption}
- summary: {type, order, heading, points: string[]}

Return ONLY the JSON array, no markdown, no explanation.`
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { topic, duration, template }: { topic: string; duration: Duration; template: Template } = await request.json()
    if (!topic?.trim()) return NextResponse.json({ error: 'Topic required' }, { status: 400 })

    const slideCount = durationToSlides(duration)

    // Create placeholder presentation
    const title = topic.length > 50 ? topic.slice(0, 50) + '...' : topic
    const { data: presentation, error: dbError } = await supabase
      .from('presentations')
      .insert({ user_id: user.id, title, topic, template, duration, status: 'generating', slides: [], slide_count: slideCount })
      .select()
      .single()

    if (dbError || !presentation) return NextResponse.json({ error: 'Failed to create presentation' }, { status: 500 })

    // Call Anthropic API
    const aiResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 4000,
        messages: [{ role: 'user', content: buildPrompt(topic, slideCount) }],
      }),
    })

    if (!aiResponse.ok) {
      await supabase.from('presentations').update({ status: 'error' }).eq('id', presentation.id)
      return NextResponse.json({ error: 'AI generation failed' }, { status: 500 })
    }

    const aiData = await aiResponse.json()
    const rawText = aiData.content[0]?.text || '[]'

    let slides: Slide[] = []
    try {
      const cleaned = rawText.replace(/```json\n?|\n?```/g, '').trim()
      slides = JSON.parse(cleaned)
      slides = slides.map((s, i) => ({ ...s, id: `slide-${i}`, order: i }))
    } catch {
      slides = generateFallbackSlides(topic, slideCount)
    }

    await supabase.from('presentations').update({
      slides, slide_count: slides.length, status: 'complete', title
    }).eq('id', presentation.id)

    return NextResponse.json({ ...presentation, slides, slide_count: slides.length, status: 'complete', title })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

function generateFallbackSlides(topic: string, count: number): Slide[] {
  return Array.from({ length: Math.min(count, 6) }, (_, i) => {
    if (i === 0) return { id: `slide-${i}`, type: 'title' as const, order: 0, heading: topic, subheading: 'An AI-Generated Presentation' }
    if (i === count - 1) return { id: `slide-${i}`, type: 'summary' as const, order: i, heading: 'Key Takeaways', points: ['Core insights explored', 'Practical applications', 'Next steps forward'] }
    return { id: `slide-${i}`, type: 'content' as const, order: i, heading: `Chapter ${i}`, points: ['Key insight one', 'Important consideration', 'Actionable takeaway', 'Future direction'] }
  })
}
