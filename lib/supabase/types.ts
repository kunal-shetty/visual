export type Database = {
  public: {
    Tables: {
      presentations: {
        Row: {
          id: string
          user_id: string
          title: string
          topic: string
          audience: 'executive' | 'student' | 'general' | 'technical'
          tone: 'professional' | 'casual' | 'academic' | 'creative'
          duration: '5-10 min' | '15-20 min' | '30+ min'
          theme: 'dark' | 'light' | 'minimal' | 'corporate'
          include_images: boolean
          image_style?: 'photorealistic' | 'illustrated' | 'abstract' | 'infographic'
          html_content: string
          slide_count: number
          image_count: number
          generation_time_ms: number
          token_usage: {
            input: number
            output: number
          }
          status: 'draft' | 'complete' | 'failed'
          error_message?: string
          created_at: string
          updated_at: string
          published_at?: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          topic: string
          audience: 'executive' | 'student' | 'general' | 'technical'
          tone: 'professional' | 'casual' | 'academic' | 'creative'
          duration: '5-10 min' | '15-20 min' | '30+ min'
          theme: 'dark' | 'light' | 'minimal' | 'corporate'
          include_images: boolean
          image_style?: 'photorealistic' | 'illustrated' | 'abstract' | 'infographic'
          html_content: string
          slide_count: number
          image_count: number
          generation_time_ms: number
          token_usage: {
            input: number
            output: number
          }
          status?: 'draft' | 'complete' | 'failed'
          error_message?: string
          created_at?: string
          updated_at?: string
          published_at?: string
        }
        Update: {
          title?: string
          html_content?: string
          slide_count?: number
          image_count?: number
          generation_time_ms?: number
          token_usage?: {
            input: number
            output: number
          }
          status?: 'draft' | 'complete' | 'failed'
          error_message?: string
          updated_at?: string
          published_at?: string
        }
      }
      generation_jobs: {
        Row: {
          id: string
          presentation_id: string
          user_id: string
          status: 'queued' | 'processing' | 'complete' | 'failed'
          current_stage: string
          progress_percentage: number
          error_message?: string
          started_at: string
          completed_at?: string
          created_at: string
        }
        Insert: {
          id?: string
          presentation_id: string
          user_id: string
          status?: 'queued' | 'processing'
          current_stage?: string
          progress_percentage?: number
          started_at?: string
          created_at?: string
        }
        Update: {
          status?: 'queued' | 'processing' | 'complete' | 'failed'
          current_stage?: string
          progress_percentage?: number
          error_message?: string
          completed_at?: string
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}
