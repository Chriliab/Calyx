import { ImageResponse } from "next/og";
import { logoDataUrl } from "@/lib/brand-assets";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home-screen icon for iPhones and iPads, which don't use SVG icons. */
export default async function AppleIcon() {
  const logo = await logoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#110E24", // the dark theme's canvas colour
        }}
      >
        <img src={logo} width={136} height={136} alt="" />
      </div>
    ),
    size,
  );
}