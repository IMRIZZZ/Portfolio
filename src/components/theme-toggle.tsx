"use client";

import { useTheme } from "@/components/theme-provider";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      size="icon"
      variant="outline"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <>
          <Sun className="w-5 h-5 fill-yellow-400" />
          <span className="sr-only">Light mode</span>
        </>
      ) : (
        <>
          <Moon className="w-5 h-5 text-slate-900 dark:text-white" />
          <span className="sr-only">Dark mode</span>
        </>
      )}
    </Button>
  );
}
