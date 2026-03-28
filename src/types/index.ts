export type Theme = 'light' | 'dark' | 'system'
export type Template = 'minimal' | 'corporate' | 'gradient' | 'glass'
export type Duration = 2 | 5 | 10 | 15 | 20
export type SlideType = 'title' | 'content' | 'image' | 'chart' | 'quote' | 'diagram' | 'summary'
export type BadgeStatus = 'draft' | 'generating' | 'complete' | 'published' | 'error'

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role?: string
  theme: Theme
  default_template: Template
  default_duration: Duration
  created_at: string
}

export interface Presentation {
  id: string
  user_id: string
  title: string
  topic: string
  template: Template
  duration: Duration
  status: BadgeStatus
  slides: Slide[]
  slide_count: number
  created_at: string
  updated_at: string
}

export interface Slide {
  id: string
  type: SlideType
  heading?: string
  subheading?: string
  points?: string[]
  quote?: string
  author?: string
  imagePlacement?: 'full' | 'right' | 'center'
  caption?: string
  chartType?: 'bar' | 'pie' | 'line'
  chartData?: { labels: string[]; datasets: { label: string; data: number[] }[] }
  diagramType?: string
  diagramDefinition?: string
  backgroundImage?: string
  order: number
}

export interface GenerateRequest {
  topic: string
  duration: Duration
  template: Template
}
