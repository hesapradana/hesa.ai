# API Routes Documentation

## 📡 Dynamic Model Fetching API

Complete API documentation for dynamically fetching and exploring Groq models.

---

## 🔌 Available Endpoints

### 1. **GET /api/models**

Fetch all available models from Groq API, categorized by type.

**Response:**
```json
{
  "success": true,
  "models": {
    "featured": [...],
    "fast": [...],
    "powerful": [...],
    "reasoning": [...],
    "preview": [...]
  },
  "counts": {
    "featured": 2,
    "fast": 2,
    "powerful": 2,
    "reasoning": 1,
    "preview": 3,
    "total": 10
  },
  "timestamp": "2025-10-08T12:00:00.000Z"
}
```

**Usage:**
```typescript
const response = await fetch('/api/models');
const { success, models, counts } = await response.json();

console.log(`Total models: ${counts.total}`);
console.log(`Featured models:`, models.featured);
```

---

### 2. **GET /api/models/[id]**

Get detailed information about a specific model.

**Parameters:**
- `id` (path): Model ID (URL encoded)

**Example:**
```
GET /api/models/openai%2Fgpt-oss-120b
GET /api/models/llama-3.1-8b-instant
```

**Response:**
```json
{
  "success": true,
  "model": {
    "id": "openai/gpt-oss-120b",
    "object": "model",
    "created": 1234567890,
    "owned_by": "OpenAI",
    "active": true,
    "context_window": 131072,
    "public_apps": true
  },
  "timestamp": "2025-10-08T12:00:00.000Z"
}
```

**Usage:**
```typescript
const modelId = "openai/gpt-oss-120b";
const response = await fetch(`/api/models/${encodeURIComponent(modelId)}`);
const { success, model } = await response.json();

console.log(`Model: ${model.id}`);
console.log(`Context: ${model.context_window} tokens`);
```

---

### 3. **GET /api/models/test**

Test Groq API connectivity and configuration.

**Response:**
```json
{
  "success": true,
  "status": {
    "connected": true,
    "statusCode": 200,
    "apiKeyConfigured": true,
    "apiKeyLength": 56,
    "apiKeyPrefix": "gsk_..."
  },
  "endpoints": {
    "listModels": "/api/models",
    "getModel": "/api/models/[id]",
    "testConnection": "/api/models/test"
  },
  "timestamp": "2025-10-08T12:00:00.000Z"
}
```

**Usage:**
```typescript
const response = await fetch('/api/models/test');
const { success, status } = await response.json();

if (status.connected) {
  console.log('✅ API connected!');
} else {
  console.error('❌ API connection failed');
}
```

---

## 🪝 React Hooks

### useModels()

Fetch all available models with automatic loading and error states.

**Example:**
```tsx
import { useModels } from "@/lib/hooks/use-models";

function ModelList() {
  const { models, counts, isLoading, error, refetch } = useModels();

  if (isLoading) return <div>Loading models...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Total Models: {counts?.total}</h2>
      
      <h3>Featured Models ({counts?.featured})</h3>
      {models?.featured.map(model => (
        <div key={model.id}>
          {model.id} - {model.owned_by}
        </div>
      ))}
      
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

**Return Values:**
- `models`: Categorized models object
- `counts`: Model counts per category
- `isLoading`: Loading state
- `error`: Error message (if any)
- `refetch()`: Function to manually refresh data

---

### useModel(modelId)

Fetch details of a specific model.

**Example:**
```tsx
import { useModel } from "@/lib/hooks/use-models";

function ModelDetail({ modelId }: { modelId: string }) {
  const { model, isLoading, error } = useModel(modelId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!model) return <div>Model not found</div>;

  return (
    <div>
      <h2>{model.id}</h2>
      <p>Owner: {model.owned_by}</p>
      <p>Context: {model.context_window.toLocaleString()} tokens</p>
      <p>Status: {model.active ? "Active" : "Inactive"}</p>
    </div>
  );
}
```

**Parameters:**
- `modelId`: Model ID to fetch (string | null)

**Return Values:**
- `model`: Model details object
- `isLoading`: Loading state
- `error`: Error message (if any)

---

### useApiTest()

Test API connectivity with manual trigger.

**Example:**
```tsx
import { useApiTest } from "@/lib/hooks/use-models";

function ApiStatus() {
  const { status, isLoading, error, testConnection } = useApiTest();

  return (
    <div>
      <button onClick={testConnection} disabled={isLoading}>
        {isLoading ? "Testing..." : "Test Connection"}
      </button>
      
      {status && (
        <div>
          <p>Status: {status.connected ? "✅ Connected" : "❌ Disconnected"}</p>
          <p>API Key: {status.apiKeyPrefix}</p>
          <p>Status Code: {status.statusCode}</p>
        </div>
      )}
      
      {error && <p className="text-red-500">Error: {error}</p>}
    </div>
  );
}
```

**Return Values:**
- `status`: API status object
- `isLoading`: Loading state
- `error`: Error message (if any)
- `testConnection()`: Function to manually test connection

---

## 🎨 UI Components

### Models Explorer Page

A complete page for exploring all available models.

**URL:** `/models`

**Features:**
- ✅ API connectivity status
- ✅ Model statistics (counts per category)
- ✅ Category filtering
- ✅ Real-time refresh
- ✅ Model details with badges

**Usage:**
```tsx
// Navigate to /models to see the explorer
<Link href="/models">Explore Models</Link>
```

---

## 🔐 Environment Setup

Make sure your `.env` file has the Groq API key:

```bash
GROQ_API_KEY=gsk_your_api_key_here
```

Get your API key from: [https://console.groq.com](https://console.groq.com)

---

## 🚀 Quick Start

### 1. Test API Connection

```bash
curl http://localhost:3000/api/models/test
```

### 2. Fetch All Models

```bash
curl http://localhost:3000/api/models
```

### 3. Get Specific Model

```bash
curl http://localhost:3000/api/models/llama-3.1-8b-instant
```

### 4. Use in React Component

```tsx
import { useModels } from "@/lib/hooks/use-models";

export default function MyComponent() {
  const { models, isLoading } = useModels();
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <div>
      {models?.featured.map(model => (
        <div key={model.id}>{model.id}</div>
      ))}
    </div>
  );
}
```

---

## 📊 Model Categories

Models are automatically categorized based on their IDs:

- **Featured**: Contains `gpt-oss-120b` or `compound`
- **Fast**: Contains `8b-instant` or `gpt-oss-20b`
- **Powerful**: Contains `70b` or `32b`
- **Reasoning**: Contains `deepseek-r1`
- **Preview**: Contains `llama-4`, `kimi`, or `preview`

---

## 🛠️ Error Handling

All endpoints return consistent error format:

```json
{
  "success": false,
  "error": "Error description",
  "message": "Detailed error message"
}
```

**Common Errors:**
- `GROQ_API_KEY not configured` - API key missing in `.env`
- `Failed to fetch models` - Network or API error
- `Model not found` - Invalid model ID

---

## 💡 Advanced Usage

### Custom Model Filtering

```tsx
const { models } = useModels();

// Filter by owner
const metaModels = models?.featured.filter(m => 
  m.owned_by === "Meta"
);

// Filter by context window
const largeContextModels = Object.values(models || {})
  .flat()
  .filter(m => m.context_window > 200000);
```

### Polling for Updates

```tsx
const { refetch } = useModels();

useEffect(() => {
  const interval = setInterval(() => {
    refetch(); // Refresh every 5 minutes
  }, 5 * 60 * 1000);
  
  return () => clearInterval(interval);
}, [refetch]);
```

### Type-Safe Usage

```tsx
import type { ModelsResponse } from "@/app/api/models/route";

const response = await fetch('/api/models');
const data: ModelsResponse = await response.json();

if (data.success && data.models) {
  // TypeScript knows the structure
  console.log(data.models.featured);
}
```

---

## 🔗 Related Files

- `/app/api/models/route.ts` - List models endpoint
- `/app/api/models/[id]/route.ts` - Get model details endpoint
- `/app/api/models/test/route.ts` - Test connection endpoint
- `/lib/hooks/use-models.tsx` - React hooks
- `/app/(landing)/models/page.tsx` - Models explorer UI
- `/ai/fetch-models.ts` - Utility functions

---

## 📝 Notes

- All endpoints use server-side API calls to protect your API key
- Models are cached on the client after first fetch
- Category filtering is done on the client side
- API key is never exposed to the browser
- Rate limits depend on your Groq plan

---

## 🎯 Next Steps

1. Visit `/models` to explore available models
2. Test API connection with `/api/models/test`
3. Integrate `useModels()` hook in your components
4. Add custom filtering or sorting logic
5. Implement model comparison features
