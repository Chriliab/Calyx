import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getBookingProfile, getSlotsForRange } from "@/server/availability";
import { formatPrice, weekRangeUtc } from "@/lib/display";
import { SlotPicker } from "./SlotPicker";

export const dynamic = "force-dynamic";

export default async function BookingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = await getBookingProfile(slug);
  if (!profile) notFound();

  const { rangeStart, rangeEnd } = weekRangeUtc(profile.timezone, 0);
  const slots = await getSlotsForRange(profile, rangeStart, rangeEnd);

  const { sessionType } = profile;

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-20 pt-10">
      <header className="border-b border-line pb-8">
        <p className="text-sm font-medium text-accent">Book a call</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted">{sessionType.title}</p>

        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          <div>
            <dt className="text-muted">Length</dt>
            <dd className="mt-0.5 font-medium text-ink">
              {sessionType.durationMinutes} minutes
            </dd>
          </div>
          <div>
            <dt className="text-muted">Price</dt>
            <dd className="mt-0.5 font-medium text-ink">
              {formatPrice(sessionType.priceCents, sessionType.currency)}
            </dd>
          </div>
        </dl>

        <p className="mt-6 text-sm text-muted">
          Questions about booking or payment?{" "}
          <Link
           href={{ pathname: "/", hash: "questions" }}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            Read the FAQ
          </Link>
        </p>
      </header>

      <div className="mt-10">
        <SlotPicker
          slug={slug}
          timezone={profile.timezone}
          initialSlots={slots.map((slot) => ({
            startsAt: slot.startsAt.toISOString(),
            endsAt: slot.endsAt.toISOString(),
          }))}
        />
      </div>
    </main>
  );
}