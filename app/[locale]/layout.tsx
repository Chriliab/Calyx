import type { Metadata, Viewport } from "next";
import { Commissioner, Literata } from "next/font/google";
import { notFound } from "next/navigation";
import { ClerkProvider } from "@clerk/nextjs";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { themeScript } from "@/lib/theme";
import "../globals.css";
import { InlineScript } from "@/components/InlineScript";

const sans = Commissioner({
  subsets: ["latin", "greek"],
  variable: "--font-sans",
});

/** Used only for italic emphasis in headlines. */
const serif = Literata({
  subsets: ["latin", "greek"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: "Calyx",
  description: "Paid consultation calls with a project intake form, for freelance consultants.",
  openGraph: {
    title: "Calyx: know the project before the call.",
    description: "Paid consultation calls with a project intake form, for freelance consultants.",
    siteName: "Calyx",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

/** Build every page once per language ahead of time, where the page allows it. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${sans.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="antialiased">
        <ClerkProvider>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}