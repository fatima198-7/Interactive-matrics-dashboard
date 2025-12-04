"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ModeToggle(): React.ReactNode | null {
  const { theme, setTheme } = useTheme();

  // Explicit boolean type for mounted
  const [mounted, setMounted] = useState<boolean>(false);

  // Prevent SSR hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // If not mounted, render nothing (SSR-safe)
  if (!mounted) return null;

  // Explicit return type for toggleTheme
  const toggleTheme = (): void => {
    // theme can be undefined initially → add fallback
    const current: "light" | "dark" | "system" =
      (theme as "light" | "dark" | "system") || "light";

    const next =
      current === "light" ? "dark" : current === "dark" ? "system" : "light";

    setTheme(next);
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={toggleTheme}
        className="relative p-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 flex items-center justify-center transition-transform hover:scale-110"
      >
        <Sun
          className={`absolute h-5 w-5 transition-all ${
            theme === "light" ? "scale-100 rotate-0" : "scale-0 -rotate-90"
          }`}
        />
        <Moon
          className={`absolute h-5 w-5 transition-all ${
            theme === "dark" ? "scale-100 rotate-0" : "scale-0 rotate-90"
          }`}
        />
        <span className="sr-only">Toggle theme</span>
      </button>
    </div>
  );
}
