import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the profile avatar, cropped to a circle. */
export default async function Icon() {
  const avatar = await readFile(join(process.cwd(), "public/me.png"));
  const src = `data:image/png;base64,${avatar.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <img src={src} alt="" width={64} height={64} style={{ borderRadius: 999 }} />
      </div>
    ),
    size,
  );
}
