import { NextResponse } from "next/server";

/**
 * GET /api/models/test
 * 
 * Test endpoint to verify Groq API connectivity
 * Returns API status and available endpoints
 */
export async function GET() {
  const apiKey = process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    return NextResponse.json(
      {
        success: false,
        error: "GROQ_API_KEY not configured",
        message: "Please set GROQ_API_KEY in your .env file",
      },
      { status: 500 }
    );
  }
  
  try {
    // Test API connectivity
    const response = await fetch("https://api.groq.com/openai/v1/models", {
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    });
    
    const isConnected = response.ok;
    const statusCode = response.status;
    
    return NextResponse.json({
      success: true,
      status: {
        connected: isConnected,
        statusCode,
        apiKeyConfigured: true,
        apiKeyLength: apiKey.length,
        apiKeyPrefix: apiKey.substring(0, 7) + "...",
      },
      endpoints: {
        listModels: "/api/models",
        getModel: "/api/models/[id]",
        testConnection: "/api/models/test",
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("API test error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Failed to connect to Groq API",
        message: error instanceof Error ? error.message : "Unknown error",
        status: {
          connected: false,
          apiKeyConfigured: true,
        },
      },
      { status: 500 }
    );
  }
}
