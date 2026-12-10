import { clerkMiddleware } from "@clerk/nextjs/server";

/**
 * Origins allowed to use sessions — rejects tokens issued to any other site.
 * Production only: previews and localhost use the development instance,
 * which serves several different origins.
 */
const appUrl = process.env.NEXT_PUBLIC_APP_URL;
const authorizedParties =
  process.env.VERCEL_ENV === "production" && appUrl ? [appUrl] : undefined;

/**
 * Reads the Clerk session on every request, so pages and actions can call auth().
 * It doesn't decide who may see what: every protected page, layout and server
 * action checks the session itself with auth.protect(), as Clerk recommends.
 */
export default clerkMiddleware({ authorizedParties });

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