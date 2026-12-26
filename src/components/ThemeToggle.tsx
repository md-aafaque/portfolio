"use client";

import { Moon, Sun } from "@/components/icons";

/** Switches between the dark and light themes and remembers the choice. CSS picks the icon, so server and client render the same markup. */
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="grid size-9 place-items-center rounded-lg border border-line text-mute transition-colors hover:border-edge hover:text-ink sm:size-10"
    >
      <Sun className="theme-sun" />
      <Moon className="theme-moon" />
    </button>
  );
}
