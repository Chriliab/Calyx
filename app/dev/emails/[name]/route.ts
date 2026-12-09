import { clientCancellationEmail } from "@/lib/emails/booking-cancelled";
import { clientConfirmationEmail, consultantNotificationEmail } from "@/lib/emails/booking-confirmed";
import { googleCalendarUrl, icsFile, type CalendarEvent } from "@/lib/calendar";
// Sample data only. Never real bookings.

const SAMPLE_CALENDAR_URL = googleCalendarUrl({
  uid: "preview@calyx.chrisliampas.dev",
  title: "Discovery call with Chris L",
  description: "Preview event.",
  startsAt: new Date("2026-12-14T08:00:00Z"),
  endsAt: new Date("2026-12-14T09:00:00Z"),
});

const SAMPLES = {
  cancelled: () =>
    clientCancellationEmail({
      clientName: "Maria",
      consultantName: "Chris L",
      sessionTitle: "Discovery call",
      when: "Monday 14 December at 10:00",
      timezone: "Europe/Athens",
    }),
  confirmed: () =>
    clientConfirmationEmail({
      clientName: "Maria",
      consultantName: "Chris L",
      sessionTitle: "Discovery call",
      when: "Monday 14 December at 10:00",
      timezone: "Europe/Athens",
      calendarUrl: SAMPLE_CALENDAR_URL,
    }),
  "new-booking": () =>
    consultantNotificationEmail({
      clientName: "Maria",
      clientEmail: "maria@example.com",
      consultantName: "Chris L",
      sessionTitle: "Discovery call",
      when: "Monday 14 December at 10:00",
      timezone: "Europe/Athens",
      projectDescription: "A booking flow for my studio.\nNeeds Stripe payments and a calendar.",
      budgetRange: "1,000–5,000 EUR",
      timeline: "Within a month",
      calendarUrl: SAMPLE_CALENDAR_URL,
    }),
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  if (process.env.NODE_ENV !== "development") {
    return new Response("Not found", { status: 404 });
  }

  const { name } = await params;
  if (!Object.hasOwn(SAMPLES, name)) {
    return new Response("Unknown email", { status: 404 });
  }

  const { html } = SAMPLES[name as keyof typeof SAMPLES]();
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}