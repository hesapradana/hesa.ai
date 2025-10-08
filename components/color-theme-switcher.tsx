"use client";

import * as React from "react";
import { Palette } from "lucide-react";
import { useColorTheme, type ColorTheme } from "@/lib/hooks/use-color-theme";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const themeLabels: Record<ColorTheme, string> = {
  vercel: "Vercel",
  claude: "Claude",
  supabase: "Supabase",
  twitter: "Twitter",
  "violet-bloom": "Violet",
  "sunset-horizon": "Sunset",
};

// Gunakan inline style untuk theme colors agar tidak depend pada CSS variables
const getThemeIndicatorColor = (theme: ColorTheme): string => {
  const colors: Record<ColorTheme, string> = {
    vercel: "#000000",
    claude: "#f97316",
    supabase: "#10b981",
    twitter: "#1d9bf0",
    "violet-bloom": "#8b5cf6",
    "sunset-horizon": "#f43f5e",
  };
  return colors[theme];
};

export function ColorThemeSwitcher() {
  const { colorTheme, changeColorTheme, mounted } = useColorTheme();

  if (!mounted) {
    return (
      <div className="w-[140px] h-9 bg-muted/50 rounded-md animate-pulse" />
    );
  }

  return (
    <Select value={colorTheme} onValueChange={(value) => changeColorTheme(value as ColorTheme)}>
      <SelectTrigger className="w-[140px]">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4" />
          <SelectValue placeholder="Select style" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {Object.entries(themeLabels).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            <div className="flex items-center gap-2">
              <div 
                className="h-3 w-3 rounded-full border border-border" 
                style={{ backgroundColor: getThemeIndicatorColor(value as ColorTheme) }}
              />
              <span>{label}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
