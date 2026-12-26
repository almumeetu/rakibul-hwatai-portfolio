"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const themeStorageKey = "rakib-portfolio-theme";

function readThemePreference(): Theme {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    return savedTheme === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    function syncTheme() {
      const savedTheme = readThemePreference();
      setTheme(savedTheme);
      applyTheme(savedTheme);
    }

    syncTheme();
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The theme still works for this visit when browser storage is unavailable.
    }
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  const themeActionLabel = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
  const themeButtonLabel = theme === "light" ? "Dark" : "Light";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={themeActionLabel}
      aria-pressed={theme === "dark"}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
        {theme === "light" ? (
          <path d="M16.4 12.8A7.1 7.1 0 0 1 7.2 3.6a7.2 7.2 0 1 0 9.2 9.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 1.8v1.5m0 13.4v1.5m8.2-8.2h-1.5M3.3 10H1.8m14-5.8-1.1 1.1m-9.4 9.4-1.1 1.1m11.6 0-1.1-1.1m-9.4-9.4L4.2 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
      </svg>
      <span>{themeButtonLabel}</span>
    </button>
  );
}
