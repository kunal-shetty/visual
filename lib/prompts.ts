import { PresentationBrief, SlideData } from './presentation-types'

export function layer1Prompt(
  userPrompt: string,
  slideCount: number,
  template: string,
  hasImages: boolean
): string {
  return `You are a senior presentation strategist. A user wants to create a ${slideCount}-slide professional presentation.

User's prompt: "${userPrompt}"
Template style: ${template}
Has context images: ${hasImages}

Analyze the prompt carefully and return a structured presentation brief as a valid JSON object with this exact schema:

{
  "title": "compelling main title (max 8 words)",
  "subtitle": "supporting tagline (max 15 words)",
  "audience": "target audience description",
  "tone": "professional|creative|inspiring|technical|casual|bold",
  "keyMessage": "the single most important takeaway (1-2 sentences)",
  "contentStyle": "data-driven|story-driven|concept-driven|mixed",
  "sections": [
    { "title": "section name", "purpose": "what this section achieves", "slideType": "cover|content|stats|quote|timeline|grid|section|closing" }
  ],
  "slideCount": ${slideCount},
  "hasContextImages": ${hasImages}
}

Create exactly ${slideCount} section entries matching the requested slide count.
Return ONLY the JSON object. No markdown fences, no explanation, no preamble.`
}

export function layer2Prompt(
  brief: PresentationBrief,
  template: string,
  accentColor: string,
  contextImageUrls: string[]
): string {
  const hasImages = contextImageUrls.length > 0
  return `You are a master slide content architect. Create a detailed, high-quality slide plan for this presentation.

BRIEF:
${JSON.stringify(brief, null, 2)}

DESIGN CONTEXT:
- Template: ${template}
- Accent color: ${accentColor}
- Context images available: ${hasImages ? contextImageUrls.length + ' images' : 'none'}
${hasImages ? `- Image URLs: ${contextImageUrls.slice(0, 3).join(', ')}` : ''}

Generate exactly ${brief.slideCount} slides as a valid JSON array. Each slide must match this schema:

{
  "id": 1,
  "type": "cover|section|content|quote|stats|timeline|grid|closing",
  "layout": "centered|split-left|split-right|grid-2x2|full-bleed|asymmetric",
  "heading": "slide heading (max 60 chars)",
  "subheading": "optional subheading (max 80 chars)",
  "bodyText": "optional body paragraph (max 150 chars)",
  "bulletPoints": ["point 1", "point 2", "point 3"],
  "stat": { "value": "dramatic number", "label": "what it measures", "context": "brief context" },
  "quote": "impactful quote text",
  "quoteAuthor": "attribution",
  "timelineItems": [{ "year": "2020", "event": "what happened" }],
  "accentTag": "short category label",
  "speakerNotes": "what to say here (1-2 sentences)",
  "contextImageUrl": "${hasImages ? contextImageUrls[0] || '' : ''}"
}

RULES:
- Slide 1: ALWAYS type "cover", layout "centered"
- Last slide: ALWAYS type "closing"
- Use "section" type as chapter dividers every 3-4 slides
- Mix layouts for visual variety — avoid repeating same layout consecutively
- "stats" slides: include a dramatic stat.value with real-looking numbers
- "quote" slides: write a relevant, impactful quote that fits the topic
- "grid" slides: include 4 bulletPoints for a 2x2 grid display
- Keep heading under 60 chars, bodyText under 150 chars
- Distribute context images across relevant content slides if available
- Content must be directly relevant to: "${brief.keyMessage}"

Return ONLY the JSON array. No markdown fences, no explanation.`
}

export function extractJSON(text: string): string {
  // Try stripping code fences first
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (fenceMatch) return fenceMatch[1].trim()
  // Try to extract array
  const arrStart = text.indexOf('[')
  const arrEnd = text.lastIndexOf(']')
  if (arrStart !== -1 && arrEnd !== -1) return text.slice(arrStart, arrEnd + 1)
  // Try to extract object
  const objStart = text.indexOf('{')
  const objEnd = text.lastIndexOf('}')
  if (objStart !== -1 && objEnd !== -1) return text.slice(objStart, objEnd + 1)
  return text
}

export function getFallbackBrief(prompt: string, slideCount: number): PresentationBrief {
  return {
    title: prompt.slice(0, 50),
    subtitle: 'A comprehensive presentation',
    audience: 'General audience',
    tone: 'professional',
    keyMessage: prompt,
    contentStyle: 'mixed',
    sections: Array.from({ length: slideCount }, (_, i) => ({
      title: i === 0 ? 'Introduction' : i === slideCount - 1 ? 'Conclusion' : `Section ${i}`,
      purpose: 'Key insight',
      slideType: i === 0 ? 'cover' : i === slideCount - 1 ? 'closing' : 'content',
    })),
    slideCount,
    hasContextImages: false,
  }
}

export function getFallbackSlides(brief: PresentationBrief): SlideData[] {
  const layouts: SlideData['layout'][] = ['centered', 'split-left', 'asymmetric', 'split-right', 'grid-2x2']
  return Array.from({ length: brief.slideCount }, (_, i) => ({
    id: i + 1,
    type: (i === 0 ? 'cover' : i === brief.slideCount - 1 ? 'closing' : i % 4 === 0 ? 'section' : 'content') as SlideData['type'],
    layout: i === 0 ? 'centered' : layouts[i % layouts.length],
    heading: brief.sections[i]?.title || `Key Point ${i + 1}`,
    subheading: brief.subtitle,
    bodyText: brief.keyMessage.slice(0, 120),
    bulletPoints: ['First key insight for this section', 'Second supporting point with detail', 'Third compelling argument'],
    accentTag: brief.sections[i]?.purpose || brief.title,
    speakerNotes: 'Pause here for audience questions.',
  }))
}
