import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "el"],
  defaultLocale: "en",
  // English keeps today's addresses; Greek lives under /el.
  localePrefix: "as-needed",
});