import { createClient } from './client'
import { Presentation, Generation, UsageMetrics, User } from './types'

// ============ PRESENTATIONS ============

export async function getPresentations(userId: string) {
  const client = createClient()
  const { data, error } = await client
    .from('presentations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Presentation[]
}

export async function getPresentation(id: string) {
  const client = createClient()
  const { data, error } = await client
    .from('presentations')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Presentation
}

export async function createPresentation(
  userId: string,
  data: {
    title: string
    topic?: string
    theme?: string
    audience?: string
    tone?: string
  }
) {
  const client = createClient()
  const { data: presentation, error } = await client
    .from('presentations')
    .insert([
      {
        user_id: userId,
        ...data,
      },
    ])
    .select()
    .single()

  if (error) throw error
  return presentation as Presentation
}

export async function updatePresentation(
  id: string,
  updates: Partial<Presentation>
) {
  const client = createClient()
  const { data, error } = await client
    .from('presentations')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Presentation
}

export async function deletePresentation(id: string) {
  const client = createClient()
  const { error } = await client
    .from('presentations')
    .delete()
    .eq('id', id)

  if (error) throw error
}

// ============ GENERATIONS ============

export async function createGeneration(
  userId: string,
  presentationId: string,
  metadata?: Record<string, any>
) {
  const client = createClient()
  const { data, error } = await client
    .from('generations')
    .insert([
      {
        user_id: userId,
        presentation_id: presentationId,
        status: 'queued',
        metadata,
      },
    ])
    .select()
    .single()

  if (error) throw error
  return data as Generation
}

export async function updateGeneration(
  id: string,
  updates: Partial<Generation>
) {
  const client = createClient()
  const { data, error } = await client
    .from('generations')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Generation
}

export async function getGeneration(id: string) {
  const client = createClient()
  const { data, error } = await client
    .from('generations')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Generation
}

export async function getGenerationsByPresentation(presentationId: string) {
  const client = createClient()
  const { data, error } = await client
    .from('generations')
    .select('*')
    .eq('presentation_id', presentationId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Generation[]
}

// ============ USAGE METRICS ============

export async function getUsageMetrics(userId: string, month: string) {
  const client = createClient()
  const { data, error } = await client
    .from('usage_metrics')
    .select('*')
    .eq('user_id', userId)
    .eq('month', month)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  return data as UsageMetrics | null
}

export async function updateUsageMetrics(
  userId: string,
  month: string,
  updates: Partial<UsageMetrics>
) {
  const client = createClient()
  
  // First, try to get existing metrics
  let existing = await getUsageMetrics(userId, month)
  
  if (!existing) {
    // Create new metrics
    const { data, error } = await client
      .from('usage_metrics')
      .insert([
        {
          user_id: userId,
          month,
          ...updates,
        },
      ])
      .select()
      .single()
    
    if (error) throw error
    return data as UsageMetrics
  }
  
  // Update existing metrics
  const { data, error } = await client
    .from('usage_metrics')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .eq('month', month)
    .select()
    .single()

  if (error) throw error
  return data as UsageMetrics
}

// ============ USERS ============

export async function getUser(id: string) {
  const client = createClient()
  const { data, error } = await client
    .from('users')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as User
}

export async function updateUser(id: string, updates: Partial<User>) {
  const client = createClient()
  const { data, error } = await client
    .from('users')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as User
}
