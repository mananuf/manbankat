import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: the profile avatar on a solid background (iOS rounds the corners). */
export default async function AppleIcon() {
  const avatar = await readFile(join(process.cwd(), "public/me.png"));
  const src = `data:image/png;base64,${avatar.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4f4f5" }}>
        <img src={src} alt="" width={180} height={180} />
      </div>
    ),
    size,
  );
}
