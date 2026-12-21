"use client";

/**
 * An inline script that runs once, while the browser reads the HTML, before first paint.
 * In the browser, React gets an inert text/plain copy: scripts rendered by React never
 * run anyway, and this way React doesn't warn about them.
 * Pattern from the Next.js guide "How to prevent flash before hydration".
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}