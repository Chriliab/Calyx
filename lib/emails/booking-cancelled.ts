import { escapeHtml } from "./escape-html";
import {
  EMAIL_COLORS as C,
  detailsTable,
  emailLayout,
  heading,
  statusLine,
} from "./layout";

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
    ${statusLine("Booking cancelled", C.danger)}
    ${heading("Your booking has been cancelled")}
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
    footerNote: "You received this email because you booked a call through Calyx.",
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