"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";

type Theme = "system" | "light" | "dark";

const KEY = "siwen-theme";
const listeners = new Set<() => void>();

function read(): Theme {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function choose(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {}
  // Same rules as the inline script in theme-script.tsx, so a choice shows at once.
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
  paintThemeColor(theme);
  listeners.forEach((listener) => listener());
}

function paintThemeColor(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const dark = theme === "dark" || (theme === "system" && meta.media.includes("dark"));
    meta.content = dark ? "#000000" : "#f2f2f7";
  });
}

const options: { value: Theme; label: string; icon: ReactNode }[] = [
  {
    value: "system",
    label: "System",
    icon: (
      <path d="M3.5 4.5h13a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1ZM7 17.5h6M10 14.5v3" />
    ),
  },
  {
    value: "light",
    label: "Light",
    icon: (
      <>
        <circle cx="10" cy="10" r="3.5" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" />
      </>
    ),
  },
  {
    value: "dark",
    label: "Dark",
    icon: <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" />,
  },
];

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);

  // React can re-insert the theme-color tags while hydrating, so set them again once it's done.
  useEffect(() => paintThemeColor(read()), []);

  return (
    <fieldset className="lp-theme">
      <legend className="lp-theme-legend">Appearance</legend>
      <div className="lp-theme-options">
        {options.map((option) => (
          <label key={option.value} className="lp-theme-option">
            <input
              type="radio"
              name="lp-theme"
              value={option.value}
              checked={theme === option.value}
              onChange={() => choose(option.value)}
            />
            <svg
              viewBox="0 0 20 20"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {option.icon}
            </svg>
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
