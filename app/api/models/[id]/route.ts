import { NextRequest, NextResponse } from "next/server";

/**
 * GET /api/models/[id]
 * 
 * Get detailed information about a specific model
 * 
 * @example
 * const response = await fetch('/api/models/openai%2Fgpt-oss-120b');
 * const { success, model } = await response.json();
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const modelId = decodeURIComponent(id);
    
    // Fetch model from Groq API
    const response = await fetch(
      `https://api.groq.com/openai/v1/models/${encodeURIComponent(modelId)}`,
      {
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          {
            success: false,
            error: "Model not found",
            modelId,
          },
          { status: 404 }
        );
      }
      
      throw new Error(`Groq API error: ${response.statusText}`);
    }
    
    const model = await response.json();
    
    return NextResponse.json({
      success: true,
      model,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching model details:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch model details",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
