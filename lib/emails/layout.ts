import { escapeHtml } from "./escape-html";

/** The site's address. Links and images in emails must be full addresses. */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://calyx.chrisliampas.dev";

// Calyx's light theme as fixed colours: email apps don't support CSS variables.
export const EMAIL_COLORS = {
  canvas: "#F7F7FB",
  surface: "#FFFFFF",
  ink: "#16132B",
  muted: "#5C5878",
  line: "#E4E2EE",
  accent: "#20793F",
  accentTint: "#E9F2EC",
  danger: "#B42318",
  navy: "#110E24",
} as const;

const C = EMAIL_COLORS;
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/** The small coloured line above each heading, like the badges on the site. */
export function statusLine(label: string, color: string) {
  return `<p style="margin:0 0 8px; font-size:13px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase; color:${color};">${escapeHtml(label)}</p>`;
}

/** The email's main heading. Escapes its text, which can include a client's name. */
export function heading(text: string) {
  return `<h1 style="margin:0 0 16px; font-size:24px; line-height:1.3; color:${C.ink};">${escapeHtml(text)}</h1>`;
}

/** A tinted block that makes the call's date and time the first thing you read. */
export function whenBlock(when: string, timezone: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 0;">
    <tr>
      <td style="background:${C.accentTint}; border-radius:10px; padding:16px 20px;">
        <p style="margin:0; font-size:13px; color:${C.muted};">When</p>
        <p style="margin:4px 0 0; font-size:18px; font-weight:600; color:${C.ink};">${escapeHtml(when)}</p>
        <p style="margin:2px 0 0; font-size:13px; color:${C.muted};">${escapeHtml(timezone)} time</p>
      </td>
    </tr>
  </table>`;
}

/** A label-and-value list, like the success page's details. Escapes every value itself. */
export function detailsTable(rows: [label: string, value: string][]) {
  const cells = rows
    .map(([label, value], index) => {
      const border = index > 0 ? `border-top:1px solid ${C.line};` : "";
      return `<tr>
        <td style="padding:10px 0;${border} font-size:14px; color:${C.muted};">${escapeHtml(label)}</td>
        <td align="right" style="padding:10px 0;${border} font-size:14px; font-weight:600; color:${C.ink};">${escapeHtml(value)}</td>
      </tr>`;
    })
    .join("");

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">${cells}</table>`;
}

/** A link that looks like a button. The colour sits on the table cell, so Outlook shows it too. */
export function button(
  href: string,
  label: string,
  variant: "primary" | "secondary" = "primary",
) {
  const cell =
    variant === "primary"
      ? `background:${C.accent};`
      : `background:${C.surface}; border:1px solid ${C.line};`;
  const text = variant === "primary" ? "#FFFFFF" : C.ink;

  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0 0;">
    <tr>
      <td style="${cell} border-radius:8px;">
        <a href="${escapeHtml(href)}" style="display:inline-block; padding:12px 22px; font-family:${FONT}; font-size:15px; font-weight:600; color:${text}; text-decoration:none;">${escapeHtml(label)}</a>
      </td>
    </tr>
  </table>`;
}

type LayoutOptions = {
  preheader: string;
  content: string; // must already be safe HTML
  footerNote: string; // why the recipient got this email
};

/** The shared Calyx frame: navy header with the logo, white card, footer. */
export function emailLayout({ preheader, content, footerNote }: LayoutOptions) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<meta name="supported-color-schemes" content="only light">
<title>Calyx</title>
</head>
<body style="margin:0; padding:0; background:${C.canvas};">
<div style="display:none; max-height:0; overflow:hidden; opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.canvas};">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
        <tr>
          <td style="background:${C.navy}; border-radius:12px 12px 0 0; padding:18px 32px;">
            <table role="presentation" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-right:12px; vertical-align:middle;">
                  <img src="${APP_URL}/apple-icon" width="36" height="36" alt="" style="display:block; border:0; border-radius:8px;">
                </td>
                <td style="vertical-align:middle; font-family:${FONT}; font-size:18px; font-weight:600; color:#FFFFFF;">Calyx</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="background:${C.surface}; border:1px solid ${C.line}; border-top:0; border-radius:0 0 12px 12px; padding:32px; font-family:${FONT}; font-size:16px; line-height:1.6; color:${C.ink};">
            ${content}
          </td>
        </tr>
        <tr>
          <td style="padding:20px 8px 0; font-family:${FONT}; font-size:13px; line-height:1.5; color:${C.muted};">
            ${escapeHtml(footerNote)}<br>
            <a href="${APP_URL}" style="color:${C.muted};">Calyx</a> · Booking for freelance consultants
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}