import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { logoDataUrl } from "@/lib/brand-assets";

export const alt = "Calyx: know the project before the call.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Colours from the dark theme in globals.css. The image generator can't read CSS variables.
const CANVAS = "#110E24";
const INK = "#F3F2FA";
const MUTED = "#A6A3C2";
const ACCENT = "#4CD37B";

function font(file: string) {
  return readFile(join(process.cwd(), "node_modules/@fontsource", file));
}

export default async function OpenGraphImage() {
  const [logo, sans400, sans600, serifItalic] = await Promise.all([
    logoDataUrl(),
    font("instrument-sans/files/instrument-sans-latin-400-normal.woff"),
    font("instrument-sans/files/instrument-sans-latin-600-normal.woff"),
    font("instrument-serif/files/instrument-serif-latin-400-italic.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: CANVAS,
          color: INK,
          fontFamily: "Instrument Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logo} width={64} height={64} alt="" />
          <span style={{ fontSize: 40, fontWeight: 600 }}>Calyx</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>
            Know the project
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 84,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            <span
              style={{
                fontFamily: "Instrument Serif",
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: 92,
                color: ACCENT,
              }}
            >
              before
            </span>
            <span style={{ marginLeft: 16 }}>the call.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 32, color: MUTED }}>
            Paid consultation calls with a project intake form.
          </div>
        </div>

        <div style={{ fontSize: 28, color: MUTED }}>calyx.chrisliampas.dev</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Sans", data: sans400, weight: 400, style: "normal" },
        { name: "Instrument Sans", data: sans600, weight: 600, style: "normal" },
        { name: "Instrument Serif", data: serifItalic, weight: 400, style: "italic" },
      ],
    },
  );
}