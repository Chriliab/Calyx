export const THEME_STORAGE_KEY = "calyx-theme";
export type Theme = "light" | "dark";

/** What the person chose: a fixed theme, or "system" to follow their device. */
export type ThemePreference = Theme | "system";

/**
 * Runs in <head> before the first paint, so the page never flashes the wrong theme.
 * A saved choice wins; otherwise the operating system decides, and keeps deciding live.
 * Plain ES5 on purpose: Next.js injects it as-is, without compiling it.
 */
export const themeScript = `(function () {
  var key = "${THEME_STORAGE_KEY}";
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try {
      var value = localStorage.getItem(key);
      return value === "dark" || value === "light" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function apply() {
    var preference = saved();
    var root = document.documentElement;
    root.dataset.themePreference = preference || "system";
    root.dataset.theme = preference || (media.matches ? "dark" : "light");
  }
  
  apply();
  media.addEventListener("change", function () {
    if (!saved()) apply();
  });
})();`;