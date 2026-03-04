// Presentation types used throughout the app

export interface PresentationBrief {
  title: string
  subtitle: string
  audience: string
  tone: 'professional' | 'creative' | 'inspiring' | 'technical' | 'casual' | 'bold'
  keyMessage: string
  contentStyle: 'data-driven' | 'story-driven' | 'concept-driven' | 'mixed'
  sections: Array<{
    title: string
    purpose: string
    slideType: string
  }>
  slideCount: number
  hasContextImages: boolean
}

export interface SlideData {
  id: number
  type: 'cover' | 'section' | 'content' | 'quote' | 'stats' | 'timeline' | 'grid' | 'closing'
  layout: 'centered' | 'split-left' | 'split-right' | 'grid-2x2' | 'full-bleed' | 'asymmetric'
  heading: string
  subheading?: string
  bodyText?: string
  bulletPoints?: string[]
  stat?: { value: string; label: string; context?: string }
  quote?: string
  quoteAuthor?: string
  timelineItems?: Array<{ year: string; event: string }>
  accentTag?: string
  speakerNotes?: string
  contextImageUrl?: string
}

export interface TemplateConfig {
  id: string
  name: string
  description: string
  fontDisplay: string
  fontBody: string
  bg: string
  bg2: string
  surfaceBg: string
  text: string
  textMuted: string
  accent: string
  accent2: string
  borderColor: string
  radius: string
  headingSize: string
  gradient: string
  slideGradient: string
  coverStyle: string
}

export interface GenerationState {
  status: 'idle' | 'layer1' | 'layer2' | 'layer3' | 'done' | 'error'
  layer1Done: boolean
  layer2Done: boolean
  layer3Done: boolean
  tokens: { layer1: number; layer2: number; layer3: number; total: number }
  brief: PresentationBrief | null
  slides: SlideData[] | null
  html: string | null
  error: string | null
}
