export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string
}

export interface Presentation {
  id: string
  title: string
  prompt: string
  html: string
  createdAt: string
  tokenCount: number
  audience: string
  tone: string
  theme: string
  slideCount: number
}

export interface TokenUsage {
  id: string
  presentationId: string
  tokens: number
  cost: number
  createdAt: string
}

export interface GenerationConfig {
  prompt: string
  audience: 'general' | 'executive' | 'student' | 'technical'
  tone: 'professional' | 'casual' | 'academic' | 'creative'
  theme: 'dark' | 'light' | 'minimal' | 'corporate'
  slideCount: number
}

export type GenerationStepStatus = 'pending' | 'active' | 'complete'

export interface GenerationStep {
  id: string
  label: string
  description: string
  status: GenerationStepStatus
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  presentationId?: string
}

export const GENERATION_STEPS: Omit<GenerationStep, 'status'>[] = [
  { id: 'enhance', label: 'Enhancing prompt', description: 'Analyzing and expanding your request' },
  { id: 'structure', label: 'Structuring outline', description: 'Building slide structure and flow' },
  { id: 'design', label: 'Designing visuals', description: 'Applying theme and layout styles' },
  { id: 'generate', label: 'Generating slides', description: 'Creating final presentation HTML' },
]

export const PLAN_LIMIT = 100_000
export const COST_PER_1K_TOKENS = 0.003
