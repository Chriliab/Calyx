import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getConsultantForUser } from "@/server/consultants";
import { getUpcomingBookings } from "@/server/dashboard";
import { BookingList } from "./BookingList";
import { ThemeSwitch } from "@/components/ThemeSwitch";

export default async function DashboardPage() {
  // Second gate: never rely on the proxy alone.
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const consultant = await getConsultantForUser(userId);

  if (!consultant) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 pb-20 pt-10">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Dashboard</h1>
        <p className="mt-8 rounded-lg border border-dashed border-line px-6 py-10 text-center text-sm text-muted">
          Your account isn&apos;t linked to a consultant profile yet.
        </p>
      </main>
    );
  }

  const bookings = await getUpcomingBookings(userId);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-20 pt-10">
      <header className="border-b border-line pb-8">
        <p className="text-sm font-medium text-accent">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
          {consultant.name}
        </h1>
        <p className="mt-3 text-sm text-muted">
          Your booking page:{" "}
          <Link
            href={`/book/${consultant.slug}`}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            /book/{consultant.slug}
          </Link>
        </p>
      </header>

      <section aria-labelledby="upcoming-title" className="mt-10">
        <h2
          id="upcoming-title"
          className="text-xl font-semibold tracking-tight text-ink"
        >
          Upcoming bookings
        </h2>
        <div className="mt-6">
          <BookingList bookings={bookings} timezone={consultant.timezone} />
        </div>
      </section>
      
      <section
        aria-labelledby="appearance-title"
        className="mt-12 border-t border-line pt-10"
      >
        <h2
          id="appearance-title"
          className="text-xl font-semibold tracking-tight text-ink"
        >
          Appearance
        </h2>
        <div className="mt-6">
          <ThemeSwitch />
        </div>
      </section>
    </main>
  );
}