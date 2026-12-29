"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { Button } from "@/components/ui/button/button";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    // Migrate preferences saved by the previous three-option menu.
    if (theme === "system") setTheme("light");
  }, [theme, setTheme]);

  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Moon className="dark:hidden" aria-hidden="true" />
      <Sun className="hidden dark:block" aria-hidden="true" />
    </Button>
  );
}
