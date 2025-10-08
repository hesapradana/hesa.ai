import { groq } from "@ai-sdk/groq";
import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from "ai";

/**
 * Groq Language Models Configuration
 * Curated list of production-ready models for chat applications
 * 
 * Categories:
 * - Featured: Flagship models with advanced capabilities
 * - Fast: Optimized for speed and real-time responses
 * - Powerful: Large models for complex reasoning
 * - Reasoning: Models with chain-of-thought capabilities
 * - Preview: Beta models for testing (may be unstable)
 */

const languageModels = {
  // ⭐ FEATURED MODELS
  "openai/gpt-oss-120b": groq("openai/gpt-oss-120b"), // OpenAI 120B - Flagship reasoning model (~500 tok/s)
  "groq/compound": groq("groq/compound"), // Groq Compound - Multi-tool system (~450 tok/s)
  
  // ⚡ FAST MODELS (Best for real-time chat)
  "llama-3.1-8b-instant": groq("llama-3.1-8b-instant"), // Meta Llama 3.1 8B - Ultra fast
  "openai/gpt-oss-20b": groq("openai/gpt-oss-20b"), // OpenAI 20B - Lighter flagship
  
  // 💪 POWERFUL MODELS (Best for complex tasks)
  "llama-3.3-70b-versatile": groq("llama-3.3-70b-versatile"), // Meta Llama 3.3 70B - Versatile
  "qwen/qwen3-32b": groq("qwen/qwen3-32b"), // Alibaba Qwen3 32B - Strong reasoning
  
  // 🧠 REASONING MODELS (Chain-of-thought)
  "deepseek-r1-distill-llama-70b": wrapLanguageModel({
    middleware: extractReasoningMiddleware({
      tagName: "think",
    }),
    model: groq("deepseek-r1-distill-llama-70b"),
  }), // DeepSeek R1 - Distilled reasoning model
  
  // 🧪 PREVIEW MODELS (Beta/Experimental)
  "meta-llama/llama-4-scout-17b-16e-instruct": groq(
    "meta-llama/llama-4-scout-17b-16e-instruct",
  ), // Meta Llama 4 Scout - Preview
  "meta-llama/llama-4-maverick-17b-128e-instruct": groq(
    "meta-llama/llama-4-maverick-17b-128e-instruct",
  ), // Meta Llama 4 Maverick - Preview
  "moonshotai/kimi-k2-instruct": groq("moonshotai/kimi-k2-instruct"), // Moonshot Kimi K2 - 262k context
};

export const model = customProvider({
  languageModels,
});

export type modelID = keyof typeof languageModels;

export const MODELS = Object.keys(languageModels);

// Default model: OpenAI GPT-OSS 120B (flagship reasoning model)
export const defaultModel: modelID = "openai/gpt-oss-120b";

/**
 * Model metadata for UI display and grouping
 */
export const modelMetadata: Record<modelID, {
  name: string;
  developer: string;
  category: "featured" | "fast" | "powerful" | "reasoning" | "preview";
  contextWindow: number;
  description: string;
}> = {
  "openai/gpt-oss-120b": {
    name: "GPT-OSS 120B",
    developer: "OpenAI",
    category: "featured",
    contextWindow: 131072,
    description: "Flagship reasoning model with 120B parameters (~500 tok/s)",
  },
  "groq/compound": {
    name: "Groq Compound",
    developer: "Groq",
    category: "featured",
    contextWindow: 131072,
    description: "Multi-tool AI system with web search & code execution (~450 tok/s)",
  },
  "llama-3.1-8b-instant": {
    name: "Llama 3.1 8B Instant",
    developer: "Meta",
    category: "fast",
    contextWindow: 131072,
    description: "Ultra-fast model optimized for real-time responses",
  },
  "openai/gpt-oss-20b": {
    name: "GPT-OSS 20B",
    developer: "OpenAI",
    category: "fast",
    contextWindow: 131072,
    description: "Lighter flagship model with excellent speed/quality balance",
  },
  "llama-3.3-70b-versatile": {
    name: "Llama 3.3 70B Versatile",
    developer: "Meta",
    category: "powerful",
    contextWindow: 131072,
    description: "Large versatile model for complex reasoning tasks",
  },
  "qwen/qwen3-32b": {
    name: "Qwen3 32B",
    developer: "Alibaba Cloud",
    category: "powerful",
    contextWindow: 131072,
    description: "Powerful model with strong reasoning capabilities",
  },
  "deepseek-r1-distill-llama-70b": {
    name: "DeepSeek R1 Distill 70B",
    developer: "DeepSeek",
    category: "reasoning",
    contextWindow: 131072,
    description: "Reasoning model with visible chain-of-thought process",
  },
  "meta-llama/llama-4-scout-17b-16e-instruct": {
    name: "Llama 4 Scout 17B",
    developer: "Meta",
    category: "preview",
    contextWindow: 131072,
    description: "Experimental Llama 4 variant - may be unstable",
  },
  "meta-llama/llama-4-maverick-17b-128e-instruct": {
    name: "Llama 4 Maverick 17B",
    developer: "Meta",
    category: "preview",
    contextWindow: 131072,
    description: "Experimental Llama 4 variant - may be unstable",
  },
  "moonshotai/kimi-k2-instruct": {
    name: "Kimi K2",
    developer: "Moonshot AI",
    category: "preview",
    contextWindow: 262144,
    description: "Super large context window (262k tokens) - preview",
  },
};
