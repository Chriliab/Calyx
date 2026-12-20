import { clerkMiddleware } from "@clerk/nextjs/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Adds the language to page addresses: /book/x is English, /el/book/x is Greek. */
const handleI18nRouting = createIntlMiddleware(routing);

/** Addresses that aren't pages, so they must never get a language. */
const NON_PAGE_PREFIXES = ["/api", "/trpc", "/__clerk", "/dev"];

function isNonPage(pathname: string) {
  return NON_PAGE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Origins allowed to use sessions — rejects tokens issued to any other site.
 * Production only: previews and localhost use the development instance,
 * which serves several different origins.
 */
const appUrl = process.env.NEXT_PUBLIC_APP_URL;
const authorizedParties =
  process.env.VERCEL_ENV === "production" && appUrl ? [appUrl] : undefined;

/**
 * Clerk reads the session on every request; pages, layouts and actions still
 * check it themselves with auth.protect(). For pages, next-intl then picks the language.
 */
export default clerkMiddleware(
  (_auth, request) => {
    if (isNonPage(request.nextUrl.pathname)) return;
    return handleI18nRouting(request);
  },
  { authorizedParties },
);

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    // Clerk's own frontend API routes
    "/__clerk/(.*)",
  ],
};