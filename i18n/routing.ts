import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "el"],
  defaultLocale: "en",
  // English keeps today's addresses; Greek lives under /el.
  localePrefix: "as-needed",
  // The address alone decides the language, with no guessing from the browser or a cookie.
  localeDetection: false,
});