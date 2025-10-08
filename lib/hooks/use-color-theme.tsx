"use client";

import { useEffect, useState } from "react";

export type ColorTheme = "vercel" | "claude" | "supabase" | "twitter" | "violet-bloom" | "sunset-horizon";

export function useColorTheme() {
  const [colorTheme, setColorTheme] = useState<ColorTheme>("vercel");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved theme from localStorage
    const saved = localStorage.getItem("color-theme") as ColorTheme;
    if (saved) {
      setColorTheme(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Remove all existing theme stylesheets
    const existingThemes = document.querySelectorAll('link[data-theme-stylesheet]');
    existingThemes.forEach(link => link.remove());

    // Create and inject new theme stylesheet
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/themes/${colorTheme}.css`;
    link.setAttribute('data-theme-stylesheet', 'true');
    document.head.appendChild(link);

    // Save to localStorage
    localStorage.setItem("color-theme", colorTheme);
  }, [colorTheme, mounted]);

  const changeColorTheme = (theme: ColorTheme) => {
    setColorTheme(theme);
  };

  return {
    colorTheme,
    changeColorTheme,
    mounted,
  };
}
