import { NextRequest, NextResponse } from 'next/server'

// Mock presentations data
const mockPresentations = [
  {
    id: '1',
    title: 'AI in Healthcare',
    topic: 'Machine learning applications in medical diagnosis',
    theme: 'dark',
    audience: 'executive',
    tone: 'professional',
    status: 'generated',
    slideCount: 7,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    generated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Climate Change Solutions',
    topic: 'Renewable energy and sustainability',
    theme: 'light',
    audience: 'student',
    tone: 'casual',
    status: 'generated',
    slideCount: 12,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    generated_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    // In a real implementation, you would:
    // 1. Get the user ID from the session/auth
    // 2. Query the database for user's presentations
    // 3. Return the data

    return NextResponse.json({
      presentations: mockPresentations,
      total: mockPresentations.length,
    })
  } catch (error) {
    console.error('Failed to fetch presentations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch presentations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, topic, theme = 'dark', audience, tone } = body

    if (!title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      )
    }

    // In a real implementation:
    // 1. Save to database
    // 2. Return the new presentation

    const newPresentation = {
      id: `pres_${Date.now()}`,
      title,
      topic,
      theme,
      audience,
      tone,
      status: 'draft',
      slideCount: 0,
      created_at: new Date().toISOString(),
      generated_at: null,
    }

    return NextResponse.json(newPresentation, { status: 201 })
  } catch (error) {
    console.error('Failed to create presentation:', error)
    return NextResponse.json(
      { error: 'Failed to create presentation' },
      { status: 500 }
    )
  }
}
