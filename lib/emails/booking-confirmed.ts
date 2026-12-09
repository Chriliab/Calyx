import { escapeHtml } from "./escape-html";
import {
  APP_URL,
  EMAIL_COLORS as C,
  button,
  detailsTable,
  emailLayout,
  heading,
  statusLine,
  whenBlock,
} from "./layout";

type ConfirmationData = {
  consultantName: string;
  clientName: string;
  sessionTitle: string;
  when: string; // already formatted in the consultant's timezone
  timezone: string;
  calendarUrl: string; // Google Calendar link for this recipient's event
};

type NotificationData = ConfirmationData & {
  clientEmail: string;
  projectDescription: string;
  budgetRange: string;
  timeline: string;
};

const ICS_NOTE = `<p style="margin:8px 0 0; font-size:13px; color:${C.muted};">Apple Calendar, Outlook or another app? Open the attached <strong>invite.ics</strong>.</p>`;

export function clientConfirmationEmail(data: ConfirmationData) {
  const subject = `Booking confirmed — ${data.sessionTitle}`;

  const content = `
    ${statusLine("Booking confirmed", C.accent)}
    ${heading("You're booked")}
    <p style="margin:0 0 12px;">Hi ${escapeHtml(data.clientName)},</p>
    <p style="margin:0;">Your call with ${escapeHtml(data.consultantName)} is confirmed.</p>
    ${whenBlock(data.when, data.timezone)}
    ${button(data.calendarUrl, "Add to Google Calendar")}
    ${ICS_NOTE}
    ${detailsTable([
      ["Session", data.sessionTitle],
      ["With", data.consultantName],
    ])}
    <p style="margin:0;">To change or cancel, reply to this email and your message goes straight to ${escapeHtml(data.consultantName)}.</p>
  `;

  const html = emailLayout({
    preheader: `Your call with ${data.consultantName} is confirmed for ${data.when}.`,
    content,
    footerNote: "You received this email because you booked a call through Calyx.",
  });

  const text = [
    `Your booking is confirmed`,
    ``,
    `Hi ${data.clientName},`,
    ``,
    `Your ${data.sessionTitle} with ${data.consultantName} is confirmed for:`,
    `${data.when} (${data.timezone})`,
    ``,
    `Add to Google Calendar: ${data.calendarUrl}`,
    `Other calendar apps: open the attached invite.ics.`,
    ``,
    `To change or cancel, reply to this email and your message goes straight to ${data.consultantName}.`,
  ].join("\n");

  return { subject, html, text };
}

export function consultantNotificationEmail(data: NotificationData) {
  const subject = `New booking — ${data.when}`;

  const content = `
    ${statusLine("New booking", C.accent)}
    ${heading(`${data.clientName} booked a call`)}
    ${whenBlock(data.when, data.timezone)}
    ${detailsTable([
      ["Session", data.sessionTitle],
      ["Email", data.clientEmail],
      ["Budget", data.budgetRange],
      ["Timeline", data.timeline],
    ])}
    <p style="margin:0 0 8px; font-size:14px; color:${C.muted};">Project</p>
    <div style="background:${C.canvas}; border-radius:10px; padding:16px 20px; white-space:pre-wrap; word-break:break-word;">${escapeHtml(data.projectDescription)}</div>
    ${button(`${APP_URL}/dashboard`, "Open dashboard")}
    ${button(data.calendarUrl, "Add to Google Calendar", "secondary")}
    ${ICS_NOTE}
  `;

  const html = emailLayout({
    preheader: `${data.clientName} booked ${data.sessionTitle} for ${data.when}.`,
    content,
    footerNote: "You received this email because someone booked a call with you on Calyx.",
  });

  const text = [
    `New booking`,
    ``,
    `${data.when} (${data.timezone})`,
    ``,
    `Client: ${data.clientName} <${data.clientEmail}>`,
    ``,
    `Project:`,
    data.projectDescription,
    ``,
    `Budget: ${data.budgetRange}`,
    `Timeline: ${data.timeline}`,
    ``,
    `Open your dashboard: ${APP_URL}/dashboard`,
    `Add to Google Calendar: ${data.calendarUrl}`,
    `Other calendar apps: open the attached invite.ics.`,
  ].join("\n");

  return { subject, html, text };
}