/**
 * Export utilities for presentations
 */

/**
 * Downloads HTML content as a file
 */
export function downloadHTML(html: string, filename: string = 'presentation.html'): void {
  const element = document.createElement('a')
  element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(html))
  element.setAttribute('download', filename)
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

/**
 * Downloads JSON data as a file
 */
export function downloadJSON(data: any, filename: string = 'data.json'): void {
  const json = JSON.stringify(data, null, 2)
  const element = document.createElement('a')
  element.setAttribute('href', 'data:application/json;charset=utf-8,' + encodeURIComponent(json))
  element.setAttribute('download', filename)
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

/**
 * Converts HTML to PDF (requires external service like html2pdf)
 */
export async function convertHTMLToPDF(
  html: string,
  filename: string = 'presentation.pdf'
): Promise<void> {
  // This would require a service like:
  // - html2pdf library
  // - Puppeteer (server-side)
  // - API service (e.g., CloudConvert, ILovePDF)
  
  console.warn('PDF conversion not yet implemented')
  throw new Error('PDF conversion requires external service configuration')
}

/**
 * Creates a zip file containing presentation assets
 */
export async function createPresentationZip(
  html: string,
  assets: { name: string; data: Blob }[],
  filename: string = 'presentation.zip'
): Promise<void> {
  // This would require the JSZip library
  // import JSZip from 'jszip'
  
  console.warn('Zip creation not yet implemented')
  throw new Error('Zip creation requires JSZip library')
}

/**
 * Copies HTML content to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy to clipboard:', err)
    return false
  }
}

/**
 * Generates a shareable link from presentation data
 */
export function generateShareLink(presentationId: string, baseUrl: string = ''): string {
  const url = baseUrl || window.location.origin
  return `${url}/presentations/${presentationId}`
}

/**
 * Creates a preview thumbnail from HTML
 */
export async function createThumbnail(
  html: string,
  width: number = 320,
  height: number = 180
): Promise<string | null> {
  try {
    // Create an iframe to render the HTML
    const iframe = document.createElement('iframe')
    iframe.style.display = 'none'
    iframe.width = String(width)
    iframe.height = String(height)
    document.body.appendChild(iframe)

    if (iframe.contentDocument) {
      iframe.contentDocument.write(html)
      iframe.contentDocument.close()

      // Wait for content to load
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Convert to canvas (requires permission)
      const canvas = await html2canvas(iframe.contentDocument.body)
      const thumbnail = canvas.toDataURL('image/jpeg', 0.8)

      document.body.removeChild(iframe)
      return thumbnail
    }

    document.body.removeChild(iframe)
    return null
  } catch (err) {
    console.error('Failed to create thumbnail:', err)
    return null
  }
}

/**
 * Validates presentation HTML structure
 */
export function validatePresentationHTML(html: string): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (!html || html.trim().length === 0) {
    errors.push('HTML content is empty')
  }

  if (!html.includes('<!DOCTYPE html>') && !html.includes('<html')) {
    errors.push('Missing HTML document structure')
  }

  if (!html.includes('<head>') || !html.includes('<body>')) {
    errors.push('Missing required HTML elements')
  }

  if (html.split('<div class="slide">').length < 2) {
    errors.push('No slides found in HTML')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Extracts text content from presentation HTML
 */
export function extractTextFromHTML(html: string): string {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')
  return doc.body.innerText || ''
}

/**
 * Gets metadata about the presentation
 */
export function getPresentationMetadata(html: string): {
  slideCount: number
  hasImages: boolean
  textContent: string
  estimatedReadTime: number
} {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  const slides = doc.querySelectorAll('.slide, [class*="slide"]')
  const images = doc.querySelectorAll('img')
  const textContent = doc.body.innerText || ''
  
  // Rough estimate: 200 words per minute
  const wordCount = textContent.split(/\s+/).length
  const estimatedReadTime = Math.max(1, Math.ceil(wordCount / 200))

  return {
    slideCount: slides.length || 1,
    hasImages: images.length > 0,
    textContent,
    estimatedReadTime,
  }
}

/**
 * Generates a shareable preview image
 */
export function generateShareImage(
  title: string,
  subtitle: string,
  width: number = 1200,
  height: number = 630
): string {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // Background
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, width, height)

  // Title
  ctx.fillStyle = '#00d9ff'
  ctx.font = 'bold 48px Arial'
  ctx.textAlign = 'center'
  ctx.fillText(title, width / 2, height / 3)

  // Subtitle
  ctx.fillStyle = '#fafafa'
  ctx.font = '24px Arial'
  ctx.fillText(subtitle, width / 2, height / 2)

  return canvas.toDataURL('image/png')
}

/**
 * Print presentation
 */
export function printPresentation(html: string): void {
  const printWindow = window.open('', '', 'height=600,width=800')
  if (printWindow) {
    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.print()
  }
}
