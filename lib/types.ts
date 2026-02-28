// Generation pipeline types
export interface UserInput {
  topic: string
  audience?: 'executive' | 'student' | 'general' | 'technical'
  tone?: 'professional' | 'casual' | 'academic' | 'creative'
  duration?: '5-10 min' | '15-20 min' | '30+ min'
  theme?: 'dark' | 'light' | 'minimal' | 'corporate'
  language?: string
  customSettings?: Record<string, any>
}

export interface Slide {
  id: string
  slideNumber: number
  type: 'title' | 'content' | 'image-focus' | 'two-column' | 'quote'
  heading: string
  subheading?: string
  bullets: string[]
  notes?: string
  ctas?: Array<{ text: string; action: 'navigate' | 'highlight' | 'expand' }>
}

export interface ImageSpec {
  slideId: string
  imagePrecision: string
  placement: 'background' | 'right' | 'left' | 'center' | 'full'
  style: 'photorealistic' | 'illustrated' | 'abstract' | 'infographic'
  aspectRatio: '16:9' | '1:1' | '4:3'
  width: number
  height: number
  dataUrl?: string
}

export interface PresentationOutput {
  html: string
  slides: Slide[]
  theme: string
  metadata: {
    generatedAt: number
    tokenUsage: {
      input: number
      output: number
    }
    costEstimate: number
    generationTime: number
  }
}

export interface GenerationProgress {
  stage: string
  percentage: number
  messages: string[]
  currentSlide?: number
  totalSlides?: number
}

export interface GenerationError {
  code: string
  message: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  retryable: boolean
  stage: string
  timestamp: number
}

export interface PresentationMetadata {
  generationId: string
  userId: string
  topicLength: number
  audience: string
  tone: string
  theme: string
  startedAt: number
  completedAt?: number
  duration?: number
  slideCount: number
  imageCount: number
  qualityScore: number
  errors: string[]
}
