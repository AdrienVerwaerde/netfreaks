"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function DarkModeButton() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="cursor-pointer text-white hover:text-cyan-500 transition-colors flex items-center gap-2 border rounded-full border-cyan-500 bg-cyan-900 p-2.5 hover:border-cyan-500 fixed bottom-8 right-6 z-100"
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 text-dark-cyan-400 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 text-dark-cyan-400 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </button>
  );
}
