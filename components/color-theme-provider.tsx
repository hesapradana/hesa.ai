"use client";

import * as React from "react";
import { useColorTheme } from "@/lib/hooks/use-color-theme";

export function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  // Initialize color theme
  useColorTheme();

  return <>{children}</>;
}
