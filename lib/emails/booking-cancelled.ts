import { escapeHtml } from "./escape-html";
import { EMAIL_COLORS as C, detailsTable, emailLayout } from "./layout";

type CancellationData = {
  clientName: string;
  consultantName: string;
  sessionTitle: string;
  when: string; // already formatted in the consultant's timezone
  timezone: string;
};

export function clientCancellationEmail(data: CancellationData) {
  const subject = `Booking cancelled — ${data.sessionTitle}`;

  const content = `
    <p style="margin:0 0 8px; font-size:13px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase; color:${C.danger};">Booking cancelled</p>
    <h1 style="margin:0 0 16px; font-size:22px; line-height:1.3; color:${C.ink};">Your booking has been cancelled</h1>
    <p style="margin:0 0 12px;">Hi ${escapeHtml(data.clientName)},</p>
    <p style="margin:0;">${escapeHtml(data.consultantName)} has cancelled your booking. These were the details:</p>
    ${detailsTable([
      ["Session", data.sessionTitle],
      ["With", data.consultantName],
      ["When", data.when],
      ["Time zone", data.timezone],
    ])}
    <p style="margin:0;">${escapeHtml(data.consultantName)} will be in touch about your refund. If you have any questions, just reply to this email.</p>
  `;

  const html = emailLayout({
    preheader: `${data.consultantName} has cancelled your booking on ${data.when}.`,
    content,
  });

  const text = [
    `Your booking has been cancelled`,
    ``,
    `Hi ${data.clientName},`,
    ``,
    `${data.consultantName} has cancelled your ${data.sessionTitle} on:`,
    `${data.when} (${data.timezone})`,
    ``,
    `${data.consultantName} will be in touch about your refund.`,
    `If you have any questions, just reply to this email.`,
  ].join("\n");

  return { subject, html, text };
}