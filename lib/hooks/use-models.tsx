"use client";

import { useState, useEffect } from "react";
import type { ModelsResponse } from "@/app/api/models/route";

interface GroqModel {
  id: string;
  object: string;
  created: number;
  owned_by: string;
  active: boolean;
  context_window: number;
}

interface UseModelsReturn {
  models: ModelsResponse["models"] | null;
  counts: ModelsResponse["counts"] | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook to fetch all available models from Groq API
 * 
 * @example
 * ```tsx
 * function ModelList() {
 *   const { models, isLoading, error } = useModels();
 *   
 *   if (isLoading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error}</div>;
 *   
 *   return (
 *     <div>
 *       <h2>Featured Models</h2>
 *       {models?.featured.map(model => (
 *         <div key={model.id}>{model.id}</div>
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 */
export function useModels(): UseModelsReturn {
  const [models, setModels] = useState<ModelsResponse["models"] | null>(null);
  const [counts, setCounts] = useState<ModelsResponse["counts"] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchModels = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch("/api/models");
      const data: ModelsResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to fetch models");
      }

      setModels(data.models || null);
      setCounts(data.counts || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      console.error("Error fetching models:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  return {
    models,
    counts,
    isLoading,
    error,
    refetch: fetchModels,
  };
}

/**
 * Hook to fetch a specific model by ID
 * 
 * @example
 * ```tsx
 * function ModelDetail() {
 *   const { model, isLoading, error } = useModel("openai/gpt-oss-120b");
 *   
 *   if (isLoading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error}</div>;
 *   
 *   return <div>{model?.id}</div>;
 * }
 * ```
 */
export function useModel(modelId: string | null) {
  const [model, setModel] = useState<GroqModel | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!modelId) {
      setModel(null);
      return;
    }

    const fetchModel = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`/api/models/${encodeURIComponent(modelId)}`);
        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || "Failed to fetch model");
        }

        setModel(data.model);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error("Error fetching model:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchModel();
  }, [modelId]);

  return { model, isLoading, error };
}

/**
 * Hook to test API connectivity
 * 
 * @example
 * ```tsx
 * function ApiStatus() {
 *   const { status, isLoading, testConnection } = useApiTest();
 *   
 *   return (
 *     <div>
 *       <button onClick={testConnection}>Test Connection</button>
 *       {status?.connected ? "✅ Connected" : "❌ Disconnected"}
 *     </div>
 *   );
 * }
 * ```
 */
export function useApiTest() {
  const [status, setStatus] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testConnection = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch("/api/models/test");
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "API test failed");
      }

      setStatus(data.status);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      console.error("Error testing API:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return { status, isLoading, error, testConnection };
}
