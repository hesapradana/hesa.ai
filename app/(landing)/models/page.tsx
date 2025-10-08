"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useModels, useApiTest } from "@/lib/hooks/use-models";
import { Loader2, CheckCircle2, XCircle, RefreshCw } from "lucide-react";

export default function ModelsPage() {
  const { models, counts, isLoading, error, refetch } = useModels();
  const { status: apiStatus, isLoading: apiTestLoading, testConnection } = useApiTest();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">AI Models Explorer</h1>
          <p className="text-muted-foreground text-lg">
            Browse all available models from Groq API
          </p>
        </div>

        {/* API Status Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>API Connection Status</CardTitle>
                <CardDescription>Test your Groq API connectivity</CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={testConnection}
                disabled={apiTestLoading}
              >
                {apiTestLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
                <span className="ml-2">Test</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {apiStatus && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {apiStatus.connected ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-500" />
                  )}
                  <span className="font-medium">
                    {apiStatus.connected ? "Connected" : "Disconnected"}
                  </span>
                  <Badge variant={apiStatus.connected ? "default" : "destructive"}>
                    Status: {apiStatus.statusCode}
                  </Badge>
                </div>
                {apiStatus.apiKeyConfigured && (
                  <div className="text-sm text-muted-foreground">
                    API Key: {apiStatus.apiKeyPrefix}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Models Stats */}
        {counts && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">⭐ Featured</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.featured}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">⚡ Fast</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.fast}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">💪 Powerful</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.powerful}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">🧠 Reasoning</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.reasoning}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">🧪 Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.preview}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">📊 Total</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.total}</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
          >
            All Models
          </Button>
          <Button
            variant={selectedCategory === "featured" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("featured")}
          >
            ⭐ Featured
          </Button>
          <Button
            variant={selectedCategory === "fast" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("fast")}
          >
            ⚡ Fast
          </Button>
          <Button
            variant={selectedCategory === "powerful" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("powerful")}
          >
            💪 Powerful
          </Button>
          <Button
            variant={selectedCategory === "reasoning" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("reasoning")}
          >
            🧠 Reasoning
          </Button>
          <Button
            variant={selectedCategory === "preview" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("preview")}
          >
            🧪 Preview
          </Button>
        </div>

        {/* Models List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Available Models</CardTitle>
                <CardDescription>
                  {isLoading
                    ? "Loading models..."
                    : error
                    ? "Failed to load models"
                    : `Showing ${selectedCategory === "all" ? "all" : selectedCategory} models`}
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={refetch}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
                <span className="ml-2">Refresh</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}

            {error && (
              <div className="text-center py-8 text-red-500">
                <XCircle className="h-8 w-8 mx-auto mb-2" />
                <p>{error}</p>
              </div>
            )}

            {models && (
              <div className="space-y-4">
                {Object.entries(models).map(([category, categoryModels]) => {
                  if (selectedCategory !== "all" && selectedCategory !== category) {
                    return null;
                  }

                  if (categoryModels.length === 0) return null;

                  const categoryIcons: Record<string, string> = {
                    featured: "⭐",
                    fast: "⚡",
                    powerful: "💪",
                    reasoning: "🧠",
                    preview: "🧪",
                  };

                  return (
                    <div key={category}>
                      <h3 className="font-semibold mb-2 capitalize">
                        {categoryIcons[category]} {category} ({categoryModels.length})
                      </h3>
                      <div className="grid gap-2">
                        {categoryModels.map((model: any) => (
                          <div
                            key={model.id}
                            className="p-3 border rounded-lg hover:bg-accent transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="font-medium">{model.id}</div>
                                <div className="text-sm text-muted-foreground">
                                  {model.owned_by}
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge variant="outline">
                                  {(model.context_window / 1000).toFixed(0)}k context
                                </Badge>
                                {model.active && (
                                  <Badge variant="default" className="ml-2">
                                    Active
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
