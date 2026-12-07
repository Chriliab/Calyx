import { escapeHtml } from "./escape-html";

// Calyx's light theme as fixed colours: email apps don't support CSS variables.
export const EMAIL_COLORS = {
  canvas: "#F7F7FB",
  surface: "#FFFFFF",
  ink: "#16132B",
  muted: "#5C5878",
  line: "#E4E2EE",
  accent: "#20793F",
  danger: "#B42318",
} as const;

const C = EMAIL_COLORS;
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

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

/** The shared Calyx frame. `content` must already be safe HTML; `preheader` is escaped here. */
export function emailLayout({ preheader, content }: { preheader: string; content: string }) {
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
          <td style="padding:0 0 20px; font-family:${FONT}; font-size:18px; font-weight:600; color:${C.ink};">Calyx</td>
        </tr>
        <tr>
          <td style="background:${C.surface}; border:1px solid ${C.line}; border-radius:12px; padding:32px; font-family:${FONT}; font-size:16px; line-height:1.6; color:${C.ink};">
            ${content}
          </td>
        </tr>
        <tr>
          <td style="padding:20px 0 0; font-family:${FONT}; font-size:13px; color:${C.muted};">Sent by Calyx · calyx.chrisliampas.dev</td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}