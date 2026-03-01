import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: presentations, error: dbError } = await supabase
      .from('presentations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (dbError) {
      throw dbError
    }

    return NextResponse.json({
      presentations: presentations || [],
      total: presentations?.length || 0,
    })
  } catch (error) {
    console.error('Failed to fetch presentations:', error)
    return NextResponse.json({ error: 'Failed to fetch presentations' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, topic, theme = 'dark', audience = 'general', tone = 'professional', duration = '5-10 min', include_images = false } = body

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    // @ts-ignore - Supabase type inference occasionally resolves to never for dynamically typed queries
    const { data: newPresentation, error: insertError } = await supabase
      .from('presentations')
      .insert([
        {
          user_id: user.id,
          title,
          topic,
          theme,
          audience,
          tone,
          duration,
          include_images,
          html_content: '',
          slide_count: 0,
          image_count: 0,
          generation_time_ms: 0,
          token_usage: { input: 0, output: 0 },
          status: 'draft',
        } as any,
      ])
      .select()
      .single()

    if (insertError) {
      throw insertError
    }

    return NextResponse.json(newPresentation, { status: 201 })
  } catch (error) {
    console.error('Failed to create presentation:', error)
    return NextResponse.json({ error: 'Failed to create presentation' }, { status: 500 })
  }
}
