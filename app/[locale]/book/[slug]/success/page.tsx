import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { DateTime } from "luxon";
import { prisma } from "@/lib/prisma";
import { AutoRefresh } from "./AutoRefresh";

export const dynamic = "force-dynamic";

type State = "confirmed" | "pending" | "inactive";

const BADGE: Record<State, { label: string; className: string }> = {
  confirmed: { label: "Confirmed", className: "border-accent/40 text-accent" },
  pending: { label: "Confirming payment", className: "border-line text-muted" },
  inactive: { label: "Not active", className: "border-danger/40 text-danger" },
};

const TITLE: Record<State, string> = {
  confirmed: "You're booked",
  pending: "Finishing your booking",
  inactive: "This booking isn't active",
};

function message(state: State, consultantName: string) {
  switch (state) {
    case "confirmed":
      return `A confirmation email is on its way. To change or cancel, reply to it and your message goes straight to ${consultantName}.`;
    case "pending":
      return "We're waiting for Stripe to confirm your payment. This usually takes a few seconds, and this page updates by itself. You'll also get an email once it's confirmed.";
    case "inactive":
      return "The payment wasn't completed in time, or the booking was cancelled. If it was cancelled after you paid, you'll have an email about your refund.";
  }
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ booking?: string }>;
}) {
  const { booking: bookingId } = await searchParams;
  // A repeated ?booking= arrives as an array, whatever the type says.
  if (typeof bookingId !== "string") notFound();

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: {
      status: true,
      startsAt: true,
      consultant: { select: { name: true, slug: true, timezone: true } },
      sessionType: { select: { title: true } },
    },
  });

  if (!booking) notFound();

  const when = DateTime.fromJSDate(booking.startsAt, {
    zone: booking.consultant.timezone,
  }).toFormat("cccc d LLLL 'at' HH:mm");

  const state: State =
    booking.status === "CONFIRMED"
      ? "confirmed"
      : booking.status === "PENDING"
        ? "pending"
        : "inactive";

  return (
    <main className="mx-auto w-full max-w-xl px-6 pb-20 pt-16">
      <div aria-live="polite">
        <span
          className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${BADGE[state].className}`}
        >
          {BADGE[state].label}
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">
          {TITLE[state]}
        </h1>
        <p className="mt-3 leading-relaxed text-muted">
          {message(state, booking.consultant.name)}
        </p>
      </div>

      <dl className="mt-8 divide-y divide-line rounded-lg border border-line bg-surface">
        <Detail label="Session" value={booking.sessionType.title} />
        <Detail label="With" value={booking.consultant.name} />
        <Detail label="When" value={when} />
        <Detail label="Time zone" value={booking.consultant.timezone} />
      </dl>

      {state === "pending" && <AutoRefresh />}

      <div className="mt-8">
        {state === "inactive" ? (
          <Link
            href={`/book/${booking.consultant.slug}`}
            className="inline-block rounded-md bg-accent px-5 py-3 font-medium text-on-accent transition-colors hover:bg-accent/90"
          >
            Pick a new time
          </Link>
        ) : (
          <Link
            href="/"
            className="text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            Back to Calyx
          </Link>
        )}
      </div>
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 px-4 py-3 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}