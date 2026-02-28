import { GoogleGenerativeAI, GenerateContentResult } from '@google/generative-ai'

// Singleton client
let client: GoogleGenerativeAI | null = null

export function getGeminiClient(): GoogleGenerativeAI {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set')
    }
    client = new GoogleGenerativeAI(apiKey)
  }
  return client
}

export async function generateWithGemini(
  modelName: string,
  systemInstruction: string,
  userPrompt: string,
  retries = 2
): Promise<string> {
  const genAI = getGeminiClient()
  const model = genAI.getGenerativeModel({
    model: modelName,
    systemInstruction,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 8192,
    },
  })

  let lastError: Error | null = null
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const result: GenerateContentResult = await model.generateContent(userPrompt)
      const text = result.response.text()
      return text
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err))
      console.error(`[gemini] Attempt ${attempt + 1} failed:`, lastError.message)
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
      }
    }
  }
  throw lastError ?? new Error('Gemini generation failed after retries')
}

/**
 * Safely parse a JSON response from Gemini, stripping markdown fences if present.
 */
export function parseJsonResponse<T>(text: string): T {
  // Strip ```json ... ``` or ``` ... ``` fences
  const stripped = text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/, '')
    .trim()

  return JSON.parse(stripped) as T
}
