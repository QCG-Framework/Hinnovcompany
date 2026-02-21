"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersLight = stored === "light";
    setIsDark(!prefersLight);
    document.documentElement.classList.toggle("dark", !prefersLight);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="surface inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-neutral-300 dark:text-neutral-200 dark:hover:border-neutral-600"
      aria-label="Toggle color theme"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
