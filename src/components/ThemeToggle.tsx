"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

type Theme = "light" | "dark";
const STORAGE_KEY = "forsena-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "light" ? "light" : "dark");
    setReady(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable (private mode); the theme still applies for this visit.
    }
    setTheme(next);
  }

  return (
    <button
      onClick={toggle}
      className="rounded-md border border-amber-200/15 bg-white/[0.03] p-2 text-parchment-dim transition hover:border-amber-300/40 hover:text-parchment"
      aria-label={ready ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Switch theme"}
      title={ready ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Switch theme"}
    >
      {!ready ? (
        <span className="block h-4 w-4" />
      ) : theme === "dark" ? (
        <Icon name="sun" className="h-4 w-4" />
      ) : (
        <Icon name="moon" className="h-4 w-4" />
      )}
    </button>
  );
}
