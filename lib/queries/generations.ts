import { createClient } from '@/lib/supabase/client'
import { Generation, TablesInsert, TablesUpdate } from '@/lib/supabase/types'

export async function createGeneration(
  generation: TablesInsert<'generations'>
): Promise<Generation> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('generations')
    .insert([generation])
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function getGenerationById(id: string): Promise<Generation | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('generations')
    .select('*')
    .eq('id', id)
    .single()

  if (error && error.code !== 'PGRST116') throw new Error(error.message)
  return data || null
}

export async function updateGeneration(
  id: string,
  updates: TablesUpdate<'generations'>
): Promise<Generation> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('generations')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function getPresentationGenerations(presentationId: string): Promise<Generation[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('generations')
    .select('*')
    .eq('presentation_id', presentationId)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data || []
}

export async function getUserGenerations(userId: string, limit: number = 20): Promise<Generation[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('generations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw new Error(error.message)
  return data || []
}
