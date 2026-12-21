"use client";

import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

/** Each language as its own speakers write it: short on screen, full for screen readers. */
const LANGUAGES: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  el: { short: "ΕΛ", name: "Ελληνικά" },
};

/** Switches between English and Greek, staying on the same page. */
export function LanguageSwitch() {
  const t = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();

  function switchTo(next: Locale) {
    if (next === locale) return;
    // A full page load, not a client-side navigation: the language sits above the
    // root layout, so switching it in the browser would rebuild <html> itself,
    // where the theme script can't run. The server renders the new language fresh.
    const path = getPathname({ href: pathname, locale: next });
    // replace(), not assign(): switching language doesn't add a step to the Back button.
    window.location.replace(`${path}${window.location.search}${window.location.hash}`);
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="flex h-9 items-center gap-0.5 rounded-md border border-line p-0.5"
    >
      <GlobeIcon className="mx-1.5 h-4 w-4 shrink-0 text-muted" />
      {routing.locales.map((code) => {
        const isActive = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={LANGUAGES[code].name}
            aria-pressed={isActive}
            onClick={() => switchTo(code)}
            className={`h-full rounded px-2 text-sm font-semibold transition-colors ${
              isActive ? "bg-ink text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            {LANGUAGES[code].short}
          </button>
        );
      })}
    </div>
  );
}

// Globe icon from Feather (feathericons.com), MIT licence. Decorative: the group's label already says "Language".
function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}