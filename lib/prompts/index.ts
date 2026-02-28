import { GenerationConfig } from '@/lib/types'

export function getPromptEnhancerPrompt(config: GenerationConfig): string {
  return `You are an expert presentation architect. Your role is to enhance and structure raw user topics into a well-organized presentation blueprint.

Topic: ${config.topic}
Audience: ${config.audience || 'general'}
Tone: ${config.tone || 'professional'}
Duration: ${config.duration || '15-20 min'}

Output ONLY valid JSON (no other text):
{
  "enhancedTopic": "Clear, expanded version of the topic",
  "audience": "executive|student|general|technical",
  "tone": "professional|casual|academic|creative",
  "estimatedSlideCount": number between 3-50,
  "structuredOutline": [
    {
      "sectionNumber": 1,
      "title": "Section title",
      "keyPoints": ["Point 1", "Point 2", "Point 3"]
    }
  ]
}

Rules:
1. Create 3-7 main sections
2. Each section has 2-4 key points
3. Ensure logical flow from introduction to conclusion
4. Return ONLY valid JSON, no explanation`
}

export function getSlideGeneratorPrompt(outline: any): string {
  return `You are an expert instructional designer. Convert this structured outline into engaging slide content:

${JSON.stringify(outline, null, 2)}

Output ONLY valid JSON:
{
  "slides": [
    {
      "id": "unique-id",
      "slideNumber": 1,
      "type": "title|content|image-focus|two-column|quote",
      "heading": "Slide Title",
      "subheading": "Optional subtitle",
      "bullets": ["Point 1", "Point 2"],
      "notes": "Speaker notes",
      "ctas": []
    }
  ]
}

Rules:
1. Slide 1 is always type: "title"
2. Each bullet is max 200 characters
3. Max 7 bullets per slide
4. Maintain consistent tone throughout
5. Return ONLY valid JSON`
}

export function getImagePlannerPrompt(slides: any[]): string {
  return `You are a visual design strategist. Plan compelling images that enhance these slides:

${JSON.stringify(slides, null, 2)}

Output ONLY valid JSON:
{
  "images": [
    {
      "slideId": "slide-id",
      "imagePrecision": "Detailed image description for generation",
      "placement": "background|right|left|center|full",
      "style": "photorealistic|illustrated|abstract|infographic",
      "aspectRatio": "16:9|1:1|4:3",
      "width": 1280,
      "height": 720
    }
  ]
}

Rules:
1. Not every slide needs an image (60-70% of slides)
2. Image descriptions must be specific and detailed
3. Use style consistently
4. Return ONLY valid JSON`
}

export function getUIComposerPrompt(slides: any[], theme: string): string {
  return `You are an expert front-end developer. Generate production-quality HTML for these slides:

Theme: ${theme}
Slides: ${JSON.stringify(slides, null, 2)}

Output a complete HTML document with:
1. Responsive design (mobile, tablet, desktop)
2. Keyboard navigation
3. Smooth transitions (300-500ms)
4. Proper accessibility
5. All CSS inline
6. No external dependencies

Focus on clean, modern design with the ${theme} theme.

Return ONLY valid HTML starting with <!DOCTYPE html>`
}

export function getReviewPolishPrompt(html: string, slideCount: number): string {
  return `You are a QA expert for presentations. Review this HTML for issues:

Slide Count: ${slideCount}
HTML Length: ${html.length} characters

Perform these checks:
1. Content consistency across slides
2. No duplicate content
3. Proper formatting and structure
4. Image rendering
5. Navigation functionality
6. Accessibility compliance

Output JSON:
{
  "status": "approved|needs-revision",
  "issues": [
    {"severity": "high|medium|low", "issue": "description", "fix": "suggestion"}
  ],
  "suggestions": ["Suggestion 1"],
  "optimizations": {
    "notes": "Any CSS/HTML optimizations"
  }
}

Return ONLY valid JSON`
}

export const FALLBACK_HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Presentation</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #1a1a1a;
      color: #ffffff;
    }
    
    .presentation {
      width: 100%;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .slide {
      width: 100%;
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;
      animation: fadeIn 0.5s ease-in;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .slide h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .slide p {
      font-size: 1.5rem;
      max-width: 80%;
      line-height: 1.6;
    }
    
    .controls {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      display: flex;
      gap: 1rem;
      z-index: 100;
    }
    
    .controls button {
      padding: 0.75rem 1.5rem;
      background: #0066cc;
      color: white;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      font-size: 1rem;
    }
    
    .controls button:hover {
      background: #0052a3;
    }
  </style>
</head>
<body>
  <div class="presentation">
    <div class="slide">
      <h1>Presentation Created</h1>
      <p>Your presentation is ready. Use arrow keys or buttons to navigate.</p>
    </div>
  </div>
  
  <div class="controls">
    <button onclick="previousSlide()">Previous</button>
    <button onclick="nextSlide()">Next</button>
  </div>
  
  <script>
    let currentSlide = 0;
    
    function nextSlide() {
      const slides = document.querySelectorAll('.slide');
      if (currentSlide < slides.length - 1) {
        currentSlide++;
        updateSlideDisplay();
      }
    }
    
    function previousSlide() {
      if (currentSlide > 0) {
        currentSlide--;
        updateSlideDisplay();
      }
    }
    
    function updateSlideDisplay() {
      const slides = document.querySelectorAll('.slide');
      slides.forEach((slide, index) => {
        slide.style.display = index === currentSlide ? 'flex' : 'none';
      });
    }
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') previousSlide();
    });
    
    updateSlideDisplay();
  </script>
</body>
</html>`
