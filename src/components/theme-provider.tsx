"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";
import type { ThemeProviderProps as NextThemesProviderProps } from "next-themes";

interface ThemeProviderProps extends Partial<NextThemesProviderProps> {
  children: ReactNode;
}

export default function ThemeProvider({
  children,
  ...props
}: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
