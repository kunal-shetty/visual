function generateMockHtml(
  title: string,
  slides: { heading: string; bullets: string[] }[],
  theme: string
): string {
  const isDark = theme === 'dark' || theme === 'corporate'
  const bg = isDark ? '#0f172a' : '#ffffff'
  const fg = isDark ? '#f1f5f9' : '#0f172a'
  const accent = isDark ? '#3b82f6' : '#2563eb'
  const cardBg = isDark ? '#1e293b' : '#f8fafc'

  const slideHtml = slides
    .map(
      (slide, i) => `
    <section style="min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:80px 60px;${i === 0 ? `background:linear-gradient(135deg,${accent},${isDark ? '#8b5cf6' : '#7c3aed'});color:#fff;` : `background:${i % 2 === 0 ? bg : cardBg};color:${fg};`}">
      <h2 style="font-size:${i === 0 ? '3.5rem' : '2.5rem'};font-weight:700;margin-bottom:24px;line-height:1.2;${i === 0 ? '' : `color:${accent};`}">${slide.heading}</h2>
      <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:16px;">
        ${slide.bullets.map((b) => `<li style="font-size:1.25rem;line-height:1.6;padding-left:24px;position:relative;"><span style="position:absolute;left:0;color:${accent};">&#x2022;</span>${b}</li>`).join('')}
      </ul>
      <div style="margin-top:auto;padding-top:40px;font-size:0.875rem;opacity:0.5;">Slide ${i + 1} of ${slides.length}</div>
    </section>`
    )
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${title}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:${bg};color:${fg};scroll-behavior:smooth;}
::selection{background:${accent};color:#fff;}
</style>
</head>
<body>
${slideHtml}
</body>
</html>`
}

interface TemplateInput {
  prompt: string
  audience: string
  tone: string
  theme: string
  slideCount: number
}

export function generateMockPresentation(input: TemplateInput): {
  html: string
  title: string
  tokenCount: number
} {
  const titleMap: Record<string, string> = {
    executive: 'Executive Briefing',
    student: 'Learning Guide',
    technical: 'Technical Deep Dive',
    general: 'Presentation',
  }

  const prefix = titleMap[input.audience] || 'Presentation'
  const topicWords = input.prompt.split(' ').slice(0, 6).join(' ')
  const title = `${prefix}: ${topicWords}${input.prompt.split(' ').length > 6 ? '...' : ''}`

  const slideTemplates = [
    {
      heading: title,
      bullets: [
        `A comprehensive ${input.tone} presentation`,
        `Designed for ${input.audience} audiences`,
        `Created with Visual AI`,
      ],
    },
    {
      heading: 'Overview & Context',
      bullets: [
        'Understanding the current landscape and key drivers',
        'Identifying opportunities for growth and innovation',
        'Setting the foundation for strategic decisions',
      ],
    },
    {
      heading: 'Key Insights',
      bullets: [
        'Data-driven analysis reveals significant trends',
        'Market dynamics are shifting toward digital-first approaches',
        'Early adopters are seeing measurable improvements',
      ],
    },
    {
      heading: 'Strategic Framework',
      bullets: [
        'Phase 1: Assessment and baseline measurement',
        'Phase 2: Implementation of core initiatives',
        'Phase 3: Scale and optimize based on results',
      ],
    },
    {
      heading: 'Implementation Roadmap',
      bullets: [
        'Q1: Foundation and team alignment',
        'Q2: Pilot programs and rapid iteration',
        'Q3-Q4: Full-scale rollout and measurement',
      ],
    },
    {
      heading: 'Impact & Metrics',
      bullets: [
        'Expected 30-40% improvement in key metrics',
        'ROI projected within first 6 months',
        'Continuous optimization through feedback loops',
      ],
    },
    {
      heading: 'Risk Mitigation',
      bullets: [
        'Identified top 5 risk factors with mitigation plans',
        'Built-in checkpoints for course correction',
        'Contingency strategies for each critical path',
      ],
    },
    {
      heading: 'Next Steps & Call to Action',
      bullets: [
        'Approve the proposed timeline and budget',
        'Assign team leads for each workstream',
        'Schedule weekly progress reviews starting next week',
      ],
    },
    {
      heading: 'Competitive Analysis',
      bullets: [
        'Benchmarked against top 5 industry competitors',
        'Identified unique differentiators and advantages',
        'Gap analysis reveals areas for improvement',
      ],
    },
    {
      heading: 'Technology Stack',
      bullets: [
        'Modern cloud-native architecture for scalability',
        'AI/ML integration for intelligent automation',
        'API-first design enabling seamless integrations',
      ],
    },
  ]

  const count = Math.min(input.slideCount, slideTemplates.length)
  const slides = slideTemplates.slice(0, count)
  const html = generateMockHtml(title, slides, input.theme)

  const baseTokens = 1200
  const perSlideTokens = 350
  const tokenCount = baseTokens + count * perSlideTokens

  return { html, title, tokenCount }
}
