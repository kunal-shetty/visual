import { NextRequest } from 'next/server'
import {
  PROMPT_ENHANCER_SYSTEM,
  SLIDE_GENERATOR_SYSTEM,
  IMAGE_PLANNER_SYSTEM,
  UI_COMPOSER_SYSTEM,
  REVIEW_POLISH_SYSTEM,
  FALLBACK_AGENT_SYSTEM,
} from '@/lib/prompts'
import { generateWithGemini, parseJsonResponse } from '@/lib/gemini'

const MODEL = 'gemini-2.5-flash'
const encoder = new TextEncoder()

function sse(event: string, data: object): Uint8Array {
  return encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
}

interface BlogOutline {
  enhancedTopic?: string
  estimatedSlideCount?: number
  structuredOutline?: unknown[]
  audience?: string
  tone?: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface SlideList { slides: any[] }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface ImageList { images: any[] }
interface ReviewResult { optimizedHtml?: string; status?: string }

export async function GET(request: NextRequest) {
  const generationId = request.nextUrl.searchParams.get('id')
  const topic = request.nextUrl.searchParams.get('topic') ?? 'Artificial Intelligence'
  const audience = request.nextUrl.searchParams.get('audience') ?? 'general'
  const tone = request.nextUrl.searchParams.get('tone') ?? 'professional'
  const theme = request.nextUrl.searchParams.get('theme') ?? 'dark'

  if (!generationId) {
    return new Response(JSON.stringify({ error: 'Missing generation ID' }), { status: 400 })
  }

  const hasGeminiKey = !!process.env.GEMINI_API_KEY

  const stream = new ReadableStream({
    async start(controller) {
      try {
        controller.enqueue(sse('generation_start', { generationId }))

        if (!hasGeminiKey) {
          // ── MOCK FALLBACK (no API key) ─────────────────────────────────
          await runMockStages(controller, generationId)
          return
        }

        // ── REAL GEMINI PIPELINE ────────────────────────────────────────
        let enhancedOutline: BlogOutline = {}
        let slidesData: SlideList = { slides: [] }
        let imagesData: ImageList = { images: [] }
        let finalHtml = ''

        // ─── Stage 1: Prompt Enhancement ───────────────────────────────
        controller.enqueue(sse('stage_start', { stage: 'prompt_enhancer' }))
        controller.enqueue(sse('stage_progress', { stage: 'prompt_enhancer', progress: 5, message: 'Analysing your topic and structuring an outline...' }))
        try {
          const raw = await generateWithGemini(
            MODEL,
            PROMPT_ENHANCER_SYSTEM,
            `Topic: ${topic}\nAudience: ${audience}\nTone: ${tone}`
          )
          enhancedOutline = parseJsonResponse<BlogOutline>(raw)
          controller.enqueue(sse('stage_progress', { stage: 'prompt_enhancer', progress: 18, message: `Outline ready: ${enhancedOutline.estimatedSlideCount ?? '?'} slides planned` }))
        } catch (e) {
          console.error('[gen] Stage 1 error:', e)
          enhancedOutline = { enhancedTopic: topic, estimatedSlideCount: 7 }
          controller.enqueue(sse('stage_progress', { stage: 'prompt_enhancer', progress: 18, message: 'Using fallback outline' }))
        }
        controller.enqueue(sse('stage_complete', { stage: 'prompt_enhancer', duration: 0 }))

        // ─── Stage 2: Slide Generation ──────────────────────────────────
        controller.enqueue(sse('stage_start', { stage: 'slide_generator' }))
        controller.enqueue(sse('stage_progress', { stage: 'slide_generator', progress: 25, message: 'Writing slide content...' }))
        try {
          const raw = await generateWithGemini(
            MODEL,
            SLIDE_GENERATOR_SYSTEM,
            `Enhanced Topic: ${enhancedOutline.enhancedTopic ?? topic}
Audience: ${audience}
Tone: ${tone}
Outline: ${JSON.stringify(enhancedOutline.structuredOutline ?? [])}`
          )
          slidesData = parseJsonResponse<SlideList>(raw)
          controller.enqueue(sse('stage_progress', { stage: 'slide_generator', progress: 40, message: `${slidesData.slides?.length ?? 0} slides generated` }))
        } catch (e) {
          console.error('[gen] Stage 2 error:', e)
          slidesData = { slides: getDefaultSlides(topic) }
          controller.enqueue(sse('stage_progress', { stage: 'slide_generator', progress: 40, message: 'Using default slide structure' }))
        }
        controller.enqueue(sse('stage_complete', { stage: 'slide_generator', duration: 0 }))

        // ─── Stage 3: Image Planning ────────────────────────────────────
        controller.enqueue(sse('stage_start', { stage: 'image_planner' }))
        controller.enqueue(sse('stage_progress', { stage: 'image_planner', progress: 48, message: 'Planning visual layout for each slide...' }))
        try {
          const raw = await generateWithGemini(
            MODEL,
            IMAGE_PLANNER_SYSTEM,
            `Slides: ${JSON.stringify(slidesData.slides)}
Topic: ${enhancedOutline.enhancedTopic ?? topic}
Theme: ${theme}`
          )
          imagesData = parseJsonResponse<ImageList>(raw)
          controller.enqueue(sse('stage_progress', { stage: 'image_planner', progress: 55, message: `Visual plan for ${imagesData.images?.length ?? 0} slides` }))
        } catch (e) {
          console.error('[gen] Stage 3 error:', e)
          imagesData = { images: [] }
          controller.enqueue(sse('stage_progress', { stage: 'image_planner', progress: 55, message: 'Proceeding without image specs' }))
        }
        controller.enqueue(sse('stage_complete', { stage: 'image_planner', duration: 0 }))

        // ─── Stage 4: UI Composition ────────────────────────────────────
        controller.enqueue(sse('stage_start', { stage: 'ui_composer' }))
        controller.enqueue(sse('stage_progress', { stage: 'ui_composer', progress: 62, message: 'Composing beautiful presentation HTML...' }))
        try {
          const raw = await generateWithGemini(
            MODEL,
            UI_COMPOSER_SYSTEM,
            `Slides: ${JSON.stringify(slidesData.slides)}
Images: ${JSON.stringify(imagesData.images)}
Theme: ${theme}
Audience: ${audience}
Tone: ${tone}`
          )
          // The UI composer returns raw HTML
          finalHtml = raw.trim().startsWith('<!DOCTYPE') ? raw : raw.replace(/^```html\s*/i, '').replace(/\s*```\s*$/, '').trim()
          controller.enqueue(sse('stage_progress', { stage: 'ui_composer', progress: 82, message: 'HTML presentation composed' }))
        } catch (e) {
          console.error('[gen] Stage 4 error:', e)
          // fallback: use FALLBACK_AGENT_SYSTEM in one shot
          try {
            const raw = await generateWithGemini(
              MODEL,
              FALLBACK_AGENT_SYSTEM,
              `Topic: ${topic}\nAudience: ${audience}\nTheme: ${theme}\nTone: ${tone}`
            )
            finalHtml = raw.trim().startsWith('<!DOCTYPE') ? raw : raw.replace(/^```html\s*/i, '').replace(/\s*```\s*$/, '').trim()
          } catch {
            finalHtml = getDefaultHtml(topic, theme)
          }
          controller.enqueue(sse('stage_progress', { stage: 'ui_composer', progress: 82, message: 'Using fallback HTML generator' }))
        }
        controller.enqueue(sse('stage_complete', { stage: 'ui_composer', duration: 0 }))

        // ─── Stage 5: Review & Polish ───────────────────────────────────
        controller.enqueue(sse('stage_start', { stage: 'review_polish' }))
        controller.enqueue(sse('stage_progress', { stage: 'review_polish', progress: 90, message: 'Running quality review...' }))
        try {
          const raw = await generateWithGemini(
            MODEL,
            REVIEW_POLISH_SYSTEM,
            `HTML: ${finalHtml.substring(0, 8000)}
Slides: ${JSON.stringify(slidesData.slides).substring(0, 2000)}`
          )
          const review = parseJsonResponse<ReviewResult>(raw)
          if (review.optimizedHtml && review.optimizedHtml.trim().startsWith('<!DOCTYPE')) {
            finalHtml = review.optimizedHtml
          }
          controller.enqueue(sse('stage_progress', { stage: 'review_polish', progress: 98, message: `Review: ${review.status ?? 'approved'}` }))
        } catch (e) {
          console.error('[gen] Stage 5 error (non-fatal):', e)
          controller.enqueue(sse('stage_progress', { stage: 'review_polish', progress: 98, message: 'Skipping review (non-fatal)' }))
        }
        controller.enqueue(sse('stage_complete', { stage: 'review_polish', duration: 0 }))

        // ─── Complete ───────────────────────────────────────────────────
        controller.enqueue(
          sse('generation_complete', {
            generationId,
            status: 'complete',
            html: finalHtml,
            metadata: {
              slideCount: slidesData.slides?.length ?? 0,
              imageCount: imagesData.images?.length ?? 0,
              generationTime: Date.now(),
              tokenUsage: { input: 0, output: 0 },
            },
          })
        )
        controller.close()
      } catch (error) {
        console.error('[gen] Fatal stream error:', error)
        controller.enqueue(sse('generation_error', { error: 'Stream processing failed' }))
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  })
}

// ── Helpers ───────────────────────────────────────────────────────────────────

async function runMockStages(controller: ReadableStreamDefaultController, generationId: string) {
  const stages = [
    { name: 'prompt_enhancer', msg: 'Structuring your presentation outline...', dur: 1500 },
    { name: 'slide_generator', msg: 'Generating slide content...', dur: 2000 },
    { name: 'image_planner', msg: 'Planning images and visuals...', dur: 1000 },
    { name: 'ui_composer', msg: 'Composing beautiful UI...', dur: 2500 },
    { name: 'review_polish', msg: 'Polishing and optimizing...', dur: 1000 },
  ]
  let totalProgress = 0
  for (let i = 0; i < stages.length; i++) {
    const s = stages[i]
    controller.enqueue(sse('stage_start', { stage: s.name }))
    for (let step = 0; step < 3; step++) {
      await new Promise((r) => setTimeout(r, s.dur / 3))
      totalProgress = Math.min(99, totalProgress + 100 / stages.length / 3)
      controller.enqueue(sse('stage_progress', { stage: s.name, progress: Math.round(totalProgress), message: s.msg }))
    }
    controller.enqueue(sse('stage_complete', { stage: s.name, duration: s.dur }))
  }
  controller.enqueue(
    sse('generation_complete', {
      generationId,
      status: 'complete',
      html: getDefaultHtml('Your Presentation', 'dark'),
      metadata: { slideCount: 5, imageCount: 3, generationTime: 8000, tokenUsage: { input: 0, output: 0 } },
    })
  )
  controller.close()
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getDefaultSlides(topic: string): any[] {
  return [
    { id: 's1', slideNumber: 1, type: 'title', heading: topic, subheading: 'Generated with PresentAI', bullets: [] },
    { id: 's2', slideNumber: 2, type: 'content', heading: 'Overview', bullets: ['Key insight 1', 'Key insight 2', 'Key insight 3'] },
    { id: 's3', slideNumber: 3, type: 'content', heading: 'Key Points', bullets: ['Point A', 'Point B', 'Point C'] },
    { id: 's4', slideNumber: 4, type: 'content', heading: 'Conclusion', bullets: ['Summary', 'Next steps', 'Call to action'] },
    { id: 's5', slideNumber: 5, type: 'quote', heading: 'Thank You', subheading: 'Questions?', bullets: [] },
  ]
}

function getDefaultHtml(topic: string, theme: string) {
  const bg = theme === 'dark' ? '#0a0a0a' : '#ffffff'
  const fg = theme === 'dark' ? '#fafafa' : '#0a0a0a'
  const accent = '#00d9ff'
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${topic}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',sans-serif;background:${bg};color:${fg};overflow:hidden}
.deck{width:100vw;height:100vh;position:relative}
.slide{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:80px;opacity:0;pointer-events:none;transition:opacity .5s}
.slide.active{opacity:1;pointer-events:auto}
h1{font-size:clamp(2rem,5vw,3.5rem);font-weight:800;margin-bottom:1rem;color:${accent}}
h2{font-size:clamp(1.5rem,3vw,2.5rem);font-weight:700;margin-bottom:1.5rem}
p,li{font-size:clamp(1rem,2vw,1.4rem);color:${fg}cc;line-height:1.6}
ul{text-align:left;list-style:none;space-y:8px}
li::before{content:'▸ ';color:${accent}}
.nav{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);display:flex;gap:12px}
.nav button{background:${accent}22;border:1px solid ${accent}55;color:${fg};padding:8px 20px;border-radius:999px;cursor:pointer;font-size:.9rem;transition:.2s}
.nav button:hover{background:${accent}44}
.progress{position:fixed;bottom:0;left:0;height:3px;background:${accent};transition:width .5s}
</style>
</head>
<body>
<div class="deck" id="deck">
  <div class="slide active"><h1>${topic}</h1><p>Generated with PresentAI · Powered by Gemini</p></div>
  <div class="slide"><h2>Overview</h2><ul><li>Comprehensive analysis</li><li>Data-driven insights</li><li>Actionable recommendations</li></ul></div>
  <div class="slide"><h2>Key Findings</h2><ul><li>Major trend 1</li><li>Major trend 2</li><li>Major trend 3</li></ul></div>
  <div class="slide"><h2>Conclusion</h2><ul><li>Summary of insights</li><li>Strategic next steps</li><li>Expected impact</li></ul></div>
  <div class="slide"><h2>Thank You</h2><p>Questions & Discussion</p></div>
</div>
<div class="nav">
  <button onclick="prev()">← Prev</button>
  <span id="counter" style="color:${fg};opacity:.5;align-self:center;font-size:.85rem"></span>
  <button onclick="next()">Next →</button>
</div>
<div class="progress" id="bar"></div>
<script>
const slides=document.querySelectorAll('.slide');let cur=0;
function show(n){slides[cur].classList.remove('active');cur=(n+slides.length)%slides.length;slides[cur].classList.add('active');document.getElementById('counter').textContent=(cur+1)+'/'+slides.length;document.getElementById('bar').style.width=((cur+1)/slides.length*100)+'%'}
function next(){show(cur+1)}function prev(){show(cur-1)}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' ')next();if(e.key==='ArrowLeft')prev()});
show(0);
</script>
</body>
</html>`
}
