// Generation Configuration
export interface GenerationConfig {
  topic: string
  audience?: 'executive' | 'student' | 'general' | 'technical'
  tone?: 'professional' | 'casual' | 'academic' | 'creative'
  duration?: '5-10 min' | '15-20 min' | '30+ min'
  theme?: 'dark' | 'light' | 'minimal' | 'corporate'
  includeImages?: boolean
  imageStyle?: 'photorealistic' | 'illustrated' | 'abstract'
}

// Agent Pipeline Types
export interface Slide {
  id: string
  slideNumber: number
  type: 'title' | 'content' | 'image-focus' | 'two-column' | 'quote'
  heading: string
  subheading?: string
  bullets: string[]
  notes?: string
  ctas?: CTA[]
}

export interface CTA {
  text: string
  action: 'navigate' | 'highlight' | 'expand'
}

export interface ImageSpec {
  slideId: string
  imagePrecision: string
  placement: 'background' | 'right' | 'left' | 'center' | 'full'
  style: 'photorealistic' | 'illustrated' | 'abstract' | 'infographic'
  aspectRatio: '16:9' | '1:1' | '4:3'
  width: number
  height: number
}

// Generation Progress Types
export enum GenerationStage {
  ENHANCING = 'enhancing',
  GENERATING_SLIDES = 'generating_slides',
  PLANNING_IMAGES = 'planning_images',
  GENERATING_IMAGES = 'generating_images',
  COMPOSING_UI = 'composing_ui',
  REVIEWING = 'reviewing',
  COMPLETE = 'complete',
  FAILED = 'failed',
}

export interface GenerationProgress {
  stage: GenerationStage
  percentage: number
  messages: string[]
  currentSlide?: number
  totalSlides?: number
}

export interface StageProgress {
  stage: GenerationStage
  progress: number
  message: string
  timestamp: number
}

// Error Types
export enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

export interface GenerationError {
  code: string
  message: string
  severity: ErrorSeverity
  retryable: boolean
  stage: string
  timestamp: number
  metadata?: Record<string, any>
}

// API Response Types
export interface APIResponse<T = any> {
  success: boolean
  data?: T
  error?: GenerationError
}

export interface GenerationInitResponse {
  generationId: string
  status: 'initiated'
  streamUrl: string
  estimatedTokens: number
  estimatedCost: string
}

export interface GenerationStatusResponse {
  id: string
  status: string
  progress: GenerationProgress
  html?: string
  slides?: Slide[]
  error?: GenerationError
}

// UI Component Props
export interface GenerationFormProps {
  onSubmit: (config: GenerationConfig) => Promise<void>
  isLoading?: boolean
}

export interface ProgressTrackerProps {
  progress: GenerationProgress
  isStreaming: boolean
  error?: GenerationError
}

export interface SlidePreviewProps {
  slide: Slide
  imageUrl?: string
  theme?: string
}

// User Types
export interface UserProfile {
  id: string
  email: string
  name?: string
  avatar_url?: string
  tier: 'free' | 'pro' | 'enterprise'
  created_at: string
  updated_at: string
}

// Metrics Types
export interface TokenUsage {
  input: number
  output: number
  total: number
}

export interface GenerationMetadata {
  generationId: string
  userId: string
  topic: string
  topicLength: number
  audience?: string
  tone?: string
  theme?: string
  
  startedAt: number
  completedAt?: number
  duration?: number
  
  slideCount: number
  imageCount: number
  
  tokens: TokenUsage
  estimatedCost: number
  
  qualityScore?: number
  errors: string[]
  status: 'success' | 'failed' | 'partial'
}
