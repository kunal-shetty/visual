import { generateMockPresentation } from '@/lib/mock/presentations'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { prompt, audience, tone, theme, slideCount } = body

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 3) {
      return Response.json({ error: 'Prompt must be at least 3 characters' }, { status: 400 })
    }

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        const send = (event: string, data: unknown) => {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`))
        }

        const steps = [
          { id: 'enhance', delay: 800 },
          { id: 'structure', delay: 1200 },
          { id: 'design', delay: 1000 },
          { id: 'generate', delay: 1500 },
        ]

        for (const step of steps) {
          send('step', { stepId: step.id, status: 'active' })
          await new Promise((r) => setTimeout(r, step.delay))
          send('step', { stepId: step.id, status: 'complete' })
        }

        const result = generateMockPresentation({
          prompt: prompt.trim(),
          audience: audience || 'general',
          tone: tone || 'professional',
          theme: theme || 'dark',
          slideCount: slideCount || 8,
        })

        const presentationId = `pres_${Date.now()}`

        send('complete', {
          presentationId,
          title: result.title,
          html: result.html,
          tokenCount: result.tokenCount,
          prompt: prompt.trim(),
          audience: audience || 'general',
          tone: tone || 'professional',
          theme: theme || 'dark',
          slideCount: slideCount || 8,
        })

        controller.close()
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    })
  } catch {
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
