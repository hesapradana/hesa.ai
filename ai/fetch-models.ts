/**
 * Utility to fetch all available models from Groq API
 * This is optional - for advanced use cases where you want to dynamically
 * discover and use all available models
 */

interface GroqModel {
  id: string;
  object: string;
  created: number;
  owned_by: string;
  active: boolean;
  context_window: number;
  public_apps?: boolean;
}

interface GroqModelsResponse {
  object: string;
  data: GroqModel[];
}

/**
 * Fetch all available models from Groq API
 * @param apiKey - Groq API key (defaults to GROQ_API_KEY env var)
 * @returns Array of available models
 */
export async function fetchGroqModels(
  apiKey?: string
): Promise<GroqModel[]> {
  const key = apiKey || process.env.GROQ_API_KEY;
  
  if (!key) {
    throw new Error("GROQ_API_KEY not found");
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/models", {
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch models: ${response.statusText}`);
    }

    const data: GroqModelsResponse = await response.json();
    
    // Filter out non-chat models (TTS, STT, guard models, etc)
    const chatModels = data.data.filter(model => {
      const id = model.id.toLowerCase();
      return !id.includes("whisper") && // No speech-to-text
             !id.includes("guard") &&    // No content moderation
             !id.includes("tts") &&      // No text-to-speech
             model.active;               // Only active models
    });

    return chatModels;
  } catch (error) {
    console.error("Error fetching Groq models:", error);
    throw error;
  }
}

/**
 * Get categorized models
 * Useful for building UI with model groups
 */
export function categorizeModels(models: GroqModel[]) {
  return {
    featured: models.filter(m => 
      m.id.includes("gpt-oss-120b") || 
      m.id.includes("compound")
    ),
    fast: models.filter(m => 
      m.id.includes("8b-instant") || 
      m.id.includes("gpt-oss-20b")
    ),
    powerful: models.filter(m => 
      m.id.includes("70b") || 
      m.id.includes("32b")
    ),
    reasoning: models.filter(m => 
      m.id.includes("deepseek-r1")
    ),
    preview: models.filter(m => 
      m.id.includes("llama-4") || 
      m.id.includes("kimi") ||
      m.id.includes("preview")
    ),
  };
}

/**
 * Example usage in an API route:
 * 
 * ```typescript
 * import { fetchGroqModels } from "@/ai/fetch-models";
 * 
 * export async function GET() {
 *   const models = await fetchGroqModels();
 *   return Response.json({ models });
 * }
 * ```
 */
