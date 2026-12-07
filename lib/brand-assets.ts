import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** The Calyx mark as a data URL, for images generated on the server (icons, link previews). */
export async function logoDataUrl() {
  const svg = await readFile(join(process.cwd(), "public/calyx-mark.svg"));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}