import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { format: string } }
) {
  try {
    const presentationId = request.nextUrl.searchParams.get('id')
    const format = params.format

    if (!presentationId) {
      return NextResponse.json(
        { error: 'Presentation ID is required' },
        { status: 400 }
      )
    }

    // Validate format
    if (!['html', 'pdf', 'pptx'].includes(format)) {
      return NextResponse.json(
        { error: 'Invalid format. Use html, pdf, or pptx' },
        { status: 400 }
      )
    }

    // In a real implementation:
    // 1. Fetch presentation from database
    // 2. Generate file based on format
    // 3. Stream the file to client

    let filename: string
    let content: string | Buffer
    let mimeType: string

    if (format === 'html') {
      filename = 'presentation.html'
      mimeType = 'text/html'
      content = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Presentation</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background: #0a0a0a;
      color: #fafafa;
      overflow: hidden;
    }
    .presentation-container {
      width: 100vw;
      height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .slide {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 60px;
      background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
      display: none;
      animation: fadeIn 0.5s ease-in-out;
    }
    .slide.active {
      display: flex;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .slide h1 {
      font-size: 3.5em;
      margin-bottom: 20px;
      color: #00d9ff;
      font-weight: 700;
    }
    .slide h2 {
      font-size: 2.5em;
      margin-bottom: 30px;
      color: #00d9ff;
    }
    .slide p, .slide li {
      font-size: 1.25em;
      line-height: 1.6;
      color: #d0d0d0;
      margin-bottom: 15px;
    }
    .slide ul {
      text-align: left;
      display: inline-block;
      list-style-position: inside;
    }
    .slide li {
      margin-bottom: 20px;
    }
    .controls {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
      z-index: 100;
    }
    button {
      padding: 10px 20px;
      background: #00d9ff;
      color: #0a0a0a;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.9em;
      transition: background 0.3s;
    }
    button:hover {
      background: #00ffff;
    }
    .slide-counter {
      position: fixed;
      top: 20px;
      right: 20px;
      font-size: 0.9em;
      color: #999999;
      background: rgba(26, 26, 26, 0.8);
      padding: 10px 15px;
      border-radius: 6px;
    }
  </style>
</head>
<body>
  <div class="presentation-container">
    <div class="slide active">
      <h1>Your Presentation</h1>
      <p>Generated with PresentAI</p>
    </div>
    <div class="slide">
      <h2>Slide 2</h2>
      <ul>
        <li>Key point 1</li>
        <li>Key point 2</li>
        <li>Key point 3</li>
      </ul>
    </div>
    <div class="slide">
      <h2>Slide 3</h2>
      <p>Lorem ipsum dolor sit amet</p>
    </div>
  </div>

  <div class="slide-counter">
    <span id="current">1</span> / <span id="total">3</span>
  </div>

  <div class="controls">
    <button id="prev">← Previous</button>
    <button id="next">Next →</button>
  </div>

  <script>
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    function showSlide(n) {
      slides.forEach(slide => slide.classList.remove('active'));
      if (n >= totalSlides) currentSlide = 0;
      if (n < 0) currentSlide = totalSlides - 1;
      slides[currentSlide].classList.add('active');
      document.getElementById('current').textContent = currentSlide + 1;
    }

    document.getElementById('next').addEventListener('click', () => {
      currentSlide++;
      showSlide(currentSlide);
    });

    document.getElementById('prev').addEventListener('click', () => {
      currentSlide--;
      showSlide(currentSlide);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        currentSlide++;
        showSlide(currentSlide);
      }
      if (e.key === 'ArrowLeft') {
        currentSlide--;
        showSlide(currentSlide);
      }
    });
  </script>
</body>
</html>`
    } else if (format === 'pdf') {
      filename = 'presentation.pdf'
      mimeType = 'application/pdf'
      // In a real implementation, use a library like pdf-lib or pdfkit
      content = Buffer.from('PDF generation not yet implemented', 'utf-8')
    } else if (format === 'pptx') {
      filename = 'presentation.pptx'
      mimeType = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      // In a real implementation, use a library like pptxgenjs
      content = Buffer.from('PPTX generation not yet implemented', 'utf-8')
    } else {
      return NextResponse.json(
        { error: 'Unknown format' },
        { status: 400 }
      )
    }

    return new NextResponse(content, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    })
  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json(
      { error: 'Failed to generate download' },
      { status: 500 }
    )
  }
}
