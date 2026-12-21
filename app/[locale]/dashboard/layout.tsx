import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { SiteHeader } from "@/components/SiteHeader";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Layouts in a protected folder check too. They don't always re-render on
  // navigation, so this is an extra check — the page still checks for itself.
  await auth.protect();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader showNav={false} showLanguageSwitch={false} actions={<UserButton />} />
      <div className="flex-1">{children}</div>
    </div>
  );
}