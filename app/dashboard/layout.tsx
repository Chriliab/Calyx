import { UserButton } from "@clerk/nextjs";
import { SiteHeader } from "@/components/SiteHeader";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader showNav={false} actions={<UserButton />} />
      <div className="flex-1">{children}</div>
    </div>
  );
}