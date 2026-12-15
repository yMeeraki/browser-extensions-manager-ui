"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className="p-3 rounded-xl bg-surface border border-border-subtle"
      >
        <div className="size-5" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label="Toggle theme"
      className="p-3 cursor-pointer rounded-xl bg-surface hover:bg-surface-hover border border-subtle"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <img
        className="size-full object-contain"
        src={isDark ? "/images/icon-sun.svg" : "/images/icon-moon.svg"}
        alt={isDark ? "Sun Icon" : "Moon Icon"}
      />
    </button>
  );
}
