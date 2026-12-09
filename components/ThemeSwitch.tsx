"use client";

import { useSyncExternalStore } from "react";
import type { ThemePreference } from "@/lib/theme";
import {
  getThemePreference,
  setThemePreference,
  subscribeToTheme,
} from "@/lib/theme-store";

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export function ThemeSwitch() {
  const preference = useSyncExternalStore(
    subscribeToTheme,
    getThemePreference,
    () => null,
  );

  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">Theme</legend>
      <p className="mt-1 text-sm text-muted">
        System follows your device&apos;s setting, and changes when it does.
      </p>

      <div className="mt-3 inline-flex gap-1 rounded-lg border border-line bg-surface p-1">
        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className="cursor-pointer rounded-md px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:text-ink has-[:checked]:bg-accent has-[:checked]:text-on-accent has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
          >
            <input
              type="radio"
              name="theme-preference"
              value={option.value}
              checked={preference === option.value}
              onChange={() => setThemePreference(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}