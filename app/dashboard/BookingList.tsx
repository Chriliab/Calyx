import type { DashboardBooking } from "@/server/dashboard";
import { formatBookingWindow } from "@/lib/display";
import { CancelBookingButton } from "./CancelBookingButton";

type Props = {
  bookings: DashboardBooking[];
  timezone: string;
};

export function BookingList({ bookings, timezone }: Props) {
  if (bookings.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-line px-6 py-10 text-center text-sm text-muted">
        No upcoming bookings yet. Share your booking page to get the first one.
      </p>
    );
  }

  const now = new Date();

  return (
    <ul role="list" className="space-y-4">
      {bookings.map((booking) => (
        <li
          key={booking.id}
          className="rounded-lg border border-line bg-surface p-5 sm:p-6"
        >
          <p className="font-semibold text-ink">
            {formatBookingWindow(booking.startsAt, booking.endsAt, timezone)}
          </p>
          <p className="mt-1 text-sm text-muted">
            {booking.client.name} ·{" "}
            <a
              href={`mailto:${booking.client.email}`}
              className="break-all font-medium text-accent underline-offset-4 hover:underline"
            >
              {booking.client.email}
            </a>
          </p>

          <dl className="mt-5 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Budget</dt>
              <dd className="mt-0.5 font-medium text-ink">{booking.budgetRange}</dd>
            </div>
            <div>
              <dt className="text-muted">Timeline</dt>
              <dd className="mt-0.5 font-medium text-ink">{booking.timeline}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">Project</dt>
              <dd className="mt-1 whitespace-pre-wrap break-words leading-relaxed text-ink">
                {booking.projectDescription}
              </dd>
            </div>
          </dl>

          {booking.startsAt > now && <CancelBookingButton bookingId={booking.id} />}
        </li>
      ))}
    </ul>
  );
}