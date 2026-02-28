import { createClient } from '@/lib/supabase/client'
import { Presentation, TablesInsert, TablesUpdate } from '@/lib/supabase/types'

export async function getUserPresentations(userId: string): Promise<Presentation[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('presentations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data || []
}

export async function getPresentationById(id: string): Promise<Presentation | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('presentations')
    .select('*')
    .eq('id', id)
    .single()

  if (error && error.code !== 'PGRST116') throw new Error(error.message)
  return data || null
}

export async function createPresentation(
  presentation: TablesInsert<'presentations'>
): Promise<Presentation> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('presentations')
    .insert([presentation])
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function updatePresentation(
  id: string,
  updates: TablesUpdate<'presentations'>
): Promise<Presentation> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('presentations')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function deletePresentation(id: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase
    .from('presentations')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}

export async function getRecentPresentations(userId: string, limit: number = 5): Promise<Presentation[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('presentations')
    .select('*')
    .eq('user_id', userId)
    .neq('status', 'deleted')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw new Error(error.message)
  return data || []
}
