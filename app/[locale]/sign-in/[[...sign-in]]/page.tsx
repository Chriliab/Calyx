import { Suspense } from "react";
import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Sign in · Calyx",
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader showNav={false} showLanguageSwitch={false} />
      <main className="flex flex-1 items-center justify-center px-6 pb-20">
        <Suspense>
          <SignIn />
        </Suspense>
      </main>
    </div>
  );
}