"use client";
import { modelID, MODELS, modelMetadata } from "@/ai/providers";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface ModelPickerProps {
  selectedModel: modelID;
  setSelectedModel: (model: modelID) => void;
}

export const ModelPicker = ({
  selectedModel,
  setSelectedModel,
}: ModelPickerProps) => {
  // Group models by category
  const groupedModels = MODELS.reduce((acc, modelId) => {
    const metadata = modelMetadata[modelId as modelID];
    if (!acc[metadata.category]) {
      acc[metadata.category] = [];
    }
    acc[metadata.category].push(modelId as modelID);
    return acc;
  }, {} as Record<string, modelID[]>);

  const categoryLabels = {
    featured: "⭐ Featured",
    fast: "⚡ Fast",
    powerful: "💪 Powerful",
    reasoning: "🧠 Reasoning",
    preview: "🧪 Preview",
  };

  return (
    <div className="absolute bottom-2 left-2 flex flex-col gap-2">
      <Select value={selectedModel} onValueChange={setSelectedModel}>
        <SelectTrigger className="w-[280px]">
          <SelectValue placeholder="Select a model" />
        </SelectTrigger>
        <SelectContent className="max-h-[400px]">
          {Object.entries(groupedModels).map(([category, models]) => (
            <SelectGroup key={category}>
              <SelectLabel className="text-xs font-semibold">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </SelectLabel>
              {models.map((modelId) => {
                const metadata = modelMetadata[modelId];
                return (
                  <SelectItem key={modelId} value={modelId}>
                    <div className="flex flex-col gap-0.5">
                      <div className="font-medium">{metadata.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {metadata.developer}
                      </div>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
