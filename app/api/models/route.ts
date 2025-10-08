import { NextResponse } from "next/server";
import { fetchGroqModels, categorizeModels } from "@/ai/fetch-models";

/**
 * GET /api/models
 * 
 * Fetch all available models from Groq API
 * Returns categorized models ready for UI consumption
 * 
 * @example
 * const response = await fetch('/api/models');
 * const { success, models, count } = await response.json();
 */
export async function GET() {
  try {
    // Fetch all available models from Groq
    const allModels = await fetchGroqModels();
    
    // Categorize models for better UI organization
    const categorized = categorizeModels(allModels);
    
    // Count models per category
    const counts = {
      featured: categorized.featured.length,
      fast: categorized.fast.length,
      powerful: categorized.powerful.length,
      reasoning: categorized.reasoning.length,
      preview: categorized.preview.length,
      total: allModels.length,
    };
    
    return NextResponse.json({
      success: true,
      models: categorized,
      counts,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching Groq models:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch models from Groq API",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * Response type for TypeScript clients
 */
export type ModelsResponse = {
  success: boolean;
  models?: {
    featured: any[];
    fast: any[];
    powerful: any[];
    reasoning: any[];
    preview: any[];
  };
  counts?: {
    featured: number;
    fast: number;
    powerful: number;
    reasoning: number;
    preview: number;
    total: number;
  };
  timestamp?: string;
  error?: string;
  message?: string;
};
