"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    const applyTheme = () => setTheme(isDark ? "light" : "dark");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => void;
    };

    if (!prefersReducedMotion && transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(applyTheme);
      return;
    }

    applyTheme();
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="sr-only">
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </span>
      {isDark ? (
        <Sun key="sun" className="w-[18px] h-[18px]" aria-hidden="true" />
      ) : (
        <Moon key="moon" className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
