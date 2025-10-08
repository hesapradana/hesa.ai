# AI Models Documentation

## 📚 Overview

Folder `ai/` berisi konfigurasi AI models dan tools untuk Hesa.AI chatbot. Semua models menggunakan **Groq API** untuk inference yang super cepat.

## 📁 File Structure

```
ai/
├── providers.ts      # Model configurations & metadata
├── tools.ts          # AI tool definitions (function calling)
└── fetch-models.ts   # Utility to fetch all available models from API
```

---

## 🤖 Available Models

### ⭐ Featured Models (Flagship)

**Best for: Production apps requiring advanced capabilities**

| Model ID | Developer | Speed | Context | Description |
|----------|-----------|-------|---------|-------------|
| `openai/gpt-oss-120b` | OpenAI | ~500 tok/s | 131k | Flagship reasoning model with 120B parameters |
| `groq/compound` | Groq | ~450 tok/s | 131k | Multi-tool AI system (web search + code execution) |

### ⚡ Fast Models

**Best for: Real-time chat, instant responses**

| Model ID | Developer | Speed | Context | Description |
|----------|-----------|-------|---------|-------------|
| `llama-3.1-8b-instant` | Meta | Ultra fast | 131k | Optimized for real-time responses |
| `openai/gpt-oss-20b` | OpenAI | Very fast | 131k | Lighter flagship with great speed/quality balance |

### 💪 Powerful Models

**Best for: Complex reasoning, long conversations**

| Model ID | Developer | Speed | Context | Description |
|----------|-----------|-------|---------|-------------|
| `llama-3.3-70b-versatile` | Meta | Fast | 131k | Large versatile model for complex tasks |
| `qwen/qwen3-32b` | Alibaba | Fast | 131k | Strong reasoning capabilities |

### 🧠 Reasoning Models

**Best for: Chain-of-thought, problem-solving**

| Model ID | Developer | Speed | Context | Description |
|----------|-----------|-------|---------|-------------|
| `deepseek-r1-distill-llama-70b` | DeepSeek | Medium | 131k | Visible reasoning with `<think>` tags |

### 🧪 Preview Models (Experimental)

**Best for: Testing new features, research**

| Model ID | Developer | Speed | Context | Description |
|----------|-----------|-------|---------|-------------|
| `meta-llama/llama-4-scout-17b-16e-instruct` | Meta | Fast | 131k | Llama 4 preview - may be unstable |
| `meta-llama/llama-4-maverick-17b-128e-instruct` | Meta | Fast | 131k | Llama 4 preview - may be unstable |
| `moonshotai/kimi-k2-instruct` | Moonshot AI | Medium | 262k | Super large context (262k tokens) |

---

## 🎯 Choosing the Right Model

### For Chat Applications:
- **Default**: `openai/gpt-oss-120b` - Best overall quality
- **Fast responses**: `llama-3.1-8b-instant` - Ultra fast
- **Complex tasks**: `llama-3.3-70b-versatile` - More powerful

### For Specific Use Cases:
- **Reasoning/Math**: `deepseek-r1-distill-llama-70b` - Shows thinking process
- **Long documents**: `moonshotai/kimi-k2-instruct` - 262k context window
- **Multi-tool**: `groq/compound` - Built-in web search & code execution

---

## 🔧 Usage

### Basic Usage

```typescript
import { model, defaultModel } from "@/ai/providers";

// Use default model (openai/gpt-oss-120b)
const result = await generateText({
  model: model(defaultModel),
  prompt: "Hello!",
});
```

### Specify Model

```typescript
import { model } from "@/ai/providers";

// Use specific model
const result = await generateText({
  model: model("llama-3.1-8b-instant"),
  prompt: "Quick response needed!",
});
```

### Access Model Metadata

```typescript
import { modelMetadata } from "@/ai/providers";

const metadata = modelMetadata["openai/gpt-oss-120b"];
console.log(metadata.name); // "GPT-OSS 120B"
console.log(metadata.developer); // "OpenAI"
console.log(metadata.description); // "Flagship reasoning model..."
```

---

## 🌐 Dynamic Model Discovery (Optional)

Jika ingin fetch semua available models dari Groq API secara dinamis:

### Create API Route

```typescript
// app/api/models/route.ts
import { fetchGroqModels, categorizeModels } from "@/ai/fetch-models";

export async function GET() {
  try {
    const models = await fetchGroqModels();
    const categorized = categorizeModels(models);
    
    return Response.json({ 
      success: true,
      models: categorized 
    });
  } catch (error) {
    return Response.json(
      { success: false, error: "Failed to fetch models" },
      { status: 500 }
    );
  }
}
```

### Call from Client

```typescript
const response = await fetch("/api/models");
const { models } = await response.json();
```

---

## 🛠️ Tools

Tools memungkinkan AI untuk memanggil fungsi eksternal. Saat ini tersedia:

### Weather Tool

```typescript
import { weatherTool } from "@/ai/tools";

const result = await generateText({
  model: model("openai/gpt-oss-120b"),
  tools: { weather: weatherTool },
  prompt: "What's the weather in Jakarta?",
});
```

### Adding Custom Tools

Edit `ai/tools.ts`:

```typescript
export const calculatorTool = tool({
  description: "Perform mathematical calculations",
  inputSchema: z.object({
    expression: z.string().describe("Math expression to evaluate"),
  }),
  execute: async ({ expression }) => {
    // Your calculation logic
    return { result: eval(expression) };
  },
});
```

---

## 📊 Model Comparison

### Speed vs Quality

```
Ultra Fast:     llama-3.1-8b-instant      ⚡⚡⚡⚡⚡ 🎯🎯🎯
Fast & Good:    openai/gpt-oss-20b        ⚡⚡⚡⚡   🎯🎯🎯🎯
Balanced:       llama-3.3-70b-versatile   ⚡⚡⚡     🎯🎯🎯🎯🎯
Best Quality:   openai/gpt-oss-120b       ⚡⚡      🎯🎯🎯🎯🎯
```

### Context Window Sizes

- **131k tokens** (~100,000 words): Most models
- **262k tokens** (~200,000 words): `moonshotai/kimi-k2-instruct`

---

## 🔐 Environment Variables

Pastikan `.env` file berisi:

```bash
GROQ_API_KEY=gsk_your_api_key_here
```

Get your API key from: [https://console.groq.com](https://console.groq.com)

---

## 🚀 Performance Tips

1. **Use `llama-3.1-8b-instant` for real-time chat** - Fastest responses
2. **Use `openai/gpt-oss-120b` for quality** - Best reasoning
3. **Enable streaming** - Better UX for long responses
4. **Optimize prompts** - Shorter prompts = faster responses
5. **Cache responses** - Reduce API calls for repeated queries

---

## 📝 Notes

- All models support **streaming** for real-time responses
- Models are **stateless** - include context in each request
- **Preview models** may be removed or changed by Groq
- **Context limits** are enforced - trim long conversations
- **Rate limits** apply based on your Groq plan

---

## 🔗 Resources

- [Groq Documentation](https://console.groq.com/docs)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [Model Playground](https://console.groq.com/playground)
