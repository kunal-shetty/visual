export async function generatePresentation(input: {
  topic: string
  audience?: string
  tone?: string
  duration?: string
  theme?: string
}) {
  const response = await fetch('/api/generation/initiate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Failed to initiate generation')
  }

  return response.json()
}

export async function getPresentations() {
  const response = await fetch('/api/presentations')
  
  if (!response.ok) {
    throw new Error('Failed to fetch presentations')
  }

  return response.json()
}

export async function getPresentation(id: string) {
  const response = await fetch(`/api/presentations/${id}`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch presentation')
  }

  return response.json()
}

export async function updatePresentation(id: string, data: any) {
  const response = await fetch(`/api/presentations/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to update presentation')
  }

  return response.json()
}

export async function deletePresentation(id: string) {
  const response = await fetch(`/api/presentations/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Failed to delete presentation')
  }

  return response.json()
}

export async function downloadPresentation(id: string, format: 'html' | 'pdf' | 'pptx' = 'html') {
  const response = await fetch(`/api/download/${format}?id=${id}`)
  
  if (!response.ok) {
    throw new Error(`Failed to download ${format}`)
  }

  return response.blob()
}
