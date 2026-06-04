"use client";

import { useTheme } from "@/components/theme-provider";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-8 relative overflow-hidden"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-4 absolute transition-all duration-300" 
        style={{ 
          opacity: resolvedTheme === "dark" ? 0 : 1, 
          transform: resolvedTheme === "dark" ? "rotate(90deg) scale(0)" : "rotate(0deg) scale(1)" 
        }} 
      />
      <Moon className="size-4 absolute transition-all duration-300" 
        style={{ 
          opacity: resolvedTheme === "dark" ? 1 : 0, 
          transform: resolvedTheme === "dark" ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0)" 
        }} 
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
