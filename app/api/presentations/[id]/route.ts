import { NextRequest, NextResponse } from 'next/server'

// Mock data
const mockPresentations: Record<string, any> = {
  '1': {
    id: '1',
    title: 'AI in Healthcare',
    topic: 'Machine learning applications in medical diagnosis',
    theme: 'dark',
    audience: 'executive',
    tone: 'professional',
    status: 'generated',
    slideCount: 7,
    html_content: '<html>...</html>',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    generated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const presentation = mockPresentations[params.id]

    if (!presentation) {
      return NextResponse.json(
        { error: 'Presentation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(presentation)
  } catch (error) {
    console.error('Failed to fetch presentation:', error)
    return NextResponse.json(
      { error: 'Failed to fetch presentation' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const presentation = mockPresentations[params.id]

    if (!presentation) {
      return NextResponse.json(
        { error: 'Presentation not found' },
        { status: 404 }
      )
    }

    // In a real implementation, update the database
    const updated = {
      ...presentation,
      ...body,
      updated_at: new Date().toISOString(),
    }

    mockPresentations[params.id] = updated

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Failed to update presentation:', error)
    return NextResponse.json(
      { error: 'Failed to update presentation' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const presentation = mockPresentations[params.id]

    if (!presentation) {
      return NextResponse.json(
        { error: 'Presentation not found' },
        { status: 404 }
      )
    }

    // In a real implementation, delete from database
    delete mockPresentations[params.id]

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to delete presentation:', error)
    return NextResponse.json(
      { error: 'Failed to delete presentation' },
      { status: 500 }
    )
  }
}
