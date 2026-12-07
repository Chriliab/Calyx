import { clientCancellationEmail } from "@/lib/emails/booking-cancelled";
import { clientConfirmationEmail, consultantNotificationEmail } from "@/lib/emails/booking-confirmed";

// Sample data only. Never real bookings.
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