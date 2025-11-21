"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent SSR hydration errors
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="relative inline-block">
      <button
        onClick={() =>
          setTheme(
            theme === "light" ? "dark" : theme === "dark" ? "system" : "light"
          )
        }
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
