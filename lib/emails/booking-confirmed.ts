import { escapeHtml } from "./escape-html";
import { EMAIL_COLORS as C, detailsTable, emailLayout } from "./layout";

type ConfirmationData = {
  consultantName: string;
  clientName: string;
  sessionTitle: string;
  when: string; // already formatted in the consultant's timezone
  timezone: string;
};

type NotificationData = ConfirmationData & {
  clientEmail: string;
  projectDescription: string;
  budgetRange: string;
  timeline: string;
};

export function clientConfirmationEmail(data: ConfirmationData) {
  const subject = `Booking confirmed — ${data.sessionTitle}`;

  const content = `
    <p style="margin:0 0 8px; font-size:13px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase; color:${C.accent};">Booking confirmed</p>
    <h1 style="margin:0 0 16px; font-size:22px; line-height:1.3; color:${C.ink};">You're booked</h1>
    <p style="margin:0 0 12px;">Hi ${escapeHtml(data.clientName)},</p>
    <p style="margin:0;">Your call with ${escapeHtml(data.consultantName)} is confirmed. Here are the details:</p>
    ${detailsTable([
      ["Session", data.sessionTitle],
      ["With", data.consultantName],
      ["When", data.when],
      ["Time zone", data.timezone],
    ])}
    <p style="margin:0;">To change or cancel, reply to this email and your message goes straight to ${escapeHtml(data.consultantName)}.</p>
  `;

  const html = emailLayout({
    preheader: `Your call with ${data.consultantName} is confirmed for ${data.when}.`,
    content,
  });

  const text = [
    `Your booking is confirmed`,
    ``,
    `Hi ${data.clientName},`,
    ``,
    `Your ${data.sessionTitle} with ${data.consultantName} is confirmed for:`,
    `${data.when} (${data.timezone})`,
    ``,
    `To change or cancel, reply to this email and your message goes straight to ${data.consultantName}.`,
  ].join("\n");

  return { subject, html, text };
}

export function consultantNotificationEmail(data: NotificationData) {
  const subject = `New booking — ${data.when}`;

  const content = `
    <p style="margin:0 0 8px; font-size:13px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase; color:${C.accent};">New booking</p>
    <h1 style="margin:0 0 4px; font-size:22px; line-height:1.3; color:${C.ink};">${escapeHtml(data.when)}</h1>
    <p style="margin:0; font-size:14px; color:${C.muted};">${escapeHtml(data.sessionTitle)} · ${escapeHtml(data.timezone)}</p>
    ${detailsTable([
      ["Client", data.clientName],
      ["Email", data.clientEmail],
      ["Budget", data.budgetRange],
      ["Timeline", data.timeline],
    ])}
    <p style="margin:0 0 6px; font-size:14px; color:${C.muted};">Project</p>
    <p style="margin:0; white-space:pre-wrap; word-break:break-word;">${escapeHtml(data.projectDescription)}</p>
  `;

  const html = emailLayout({
    preheader: `${data.clientName} booked ${data.sessionTitle} for ${data.when}.`,
    content,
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
  ].join("\n");

  return { subject, html, text };
}