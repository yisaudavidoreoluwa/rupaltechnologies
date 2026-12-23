"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "rupal-theme";

function getSystemTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getEffectiveTheme(): ThemeMode {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark" || attr === "light") return attr;
  return getSystemTheme();
}

function applyTheme(stored: ThemeMode | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (stored === "dark" || stored === "light") {
    meta?.setAttribute("content", stored);
    document.documentElement.dataset.theme = stored;
  } else {
    meta?.setAttribute("content", "light dark");
    delete document.documentElement.dataset.theme;
  }
}

interface ThemeToggleProps {
  compact?: boolean;
}

/**
 * Accessible two-state Light / Dark mode toggle following Modern Web Guidance:
 * - Syncs <meta name="color-scheme">, data-theme, localStorage, and other tabs.
 * - Stores override only when deviating from the OS preference so returning to
 *   the OS value restores automatic system tracking.
 */
export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<ThemeMode>("light");

  useEffect(() => {
    setMounted(true);
    setMode(getEffectiveTheme());

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          setMode(mq.matches ? "dark" : "light");
        }
      } catch {
        setMode(mq.matches ? "dark" : "light");
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const val =
        event.newValue === "dark" || event.newValue === "light"
          ? event.newValue
          : null;
      applyTheme(val);
      setMode(val ?? getSystemTheme());
    };

    mq.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      mq.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggle = () => {
    const current = getEffectiveTheme();
    const target: ThemeMode = current === "dark" ? "light" : "dark";
    const system = getSystemTheme();

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY);
        applyTheme(null);
      } else {
        localStorage.setItem(STORAGE_KEY, target);
        applyTheme(target);
      }
    } catch {
      applyTheme(target);
    }

    setMode(target);
  };

  const isDark = mounted ? mode === "dark" : false;
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={`theme-toggle-track group relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-1 transition-all focus-visible:outline-offset-2 ${
        compact ? "h-10 w-[72px]" : "h-9 w-[66px]"
      }`}
    >
      {/* Subtle fixed background icons */}
      <span
        className="pointer-events-none flex w-full items-center justify-between px-1.5 text-muted"
        aria-hidden="true"
      >
        <Sun className="h-3.5 w-3.5 opacity-60" />
        <Moon className="h-3.5 w-3.5 opacity-60" />
      </span>

      {/* Sliding elevated thumb */}
      <span
        aria-hidden="true"
        className={`theme-toggle-thumb absolute left-1 top-1 flex items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact ? "h-8 w-8" : "h-7 w-7"
        } ${isDark ? "translate-x-[30px]" : "translate-x-0"}`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-crimson-bright" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-crimson-bright" />
        )}
      </span>
    </button>
  );
}
