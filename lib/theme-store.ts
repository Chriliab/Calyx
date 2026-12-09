import { THEME_STORAGE_KEY, type Theme, type ThemePreference } from "./theme";

// Browser-only helpers shared by every theme control, so they always agree.

function root() {
  return document.documentElement;
}

/** Calls onChange whenever the theme or the choice changes, from any control on the page. */
export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), {
    attributes: true,
    attributeFilter: ["data-theme", "data-theme-preference"],
  });
  return () => observer.disconnect();
}

export function getTheme(): Theme | null {
  const value = root().dataset.theme;
  return value === "light" || value === "dark" ? value : null;
}

export function getThemePreference(): ThemePreference | null {
  const value = root().dataset.themePreference;
  return value === "light" || value === "dark" || value === "system" ? value : null;
}

export function setThemePreference(preference: ThemePreference) {
  const theme: Theme =
    preference === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : preference;

  try {
    if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Storage can be blocked (private mode, strict settings). The choice still applies to this page.
  }

  root().dataset.themePreference = preference;
  root().dataset.theme = theme;
}