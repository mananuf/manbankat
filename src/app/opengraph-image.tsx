import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { DATA } from "@/data/resume";

export const dynamic = "force-static";
export const alt = `${DATA.name}: ${DATA.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const root = process.cwd();
  const [clash, cabinet, avatar] = await Promise.all([
    readFile(join(root, "public/fonts/ClashDisplay-Semibold.ttf")),
    readFile(join(root, "public/fonts/CabinetGrotesk-Medium.ttf")),
    readFile(join(root, "public/me.png")),
  ]);
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  // deterministic "network" backdrop
  const dots = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 137.5) % 1200,
    y: ((i * 89.3) % 330) + 10,
    r: i % 7 === 0 ? 6 : 3,
  }));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a0a0a",
          color: "#fafafa",
          padding: 64,
          position: "relative",
          fontFamily: "Cabinet Grotesk",
        }}
      >
        {dots.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: d.r,
              height: d.r,
              borderRadius: 999,
              background: d.r > 3 ? "rgba(250,250,250,0.55)" : "rgba(250,250,250,0.22)",
            }}
          />
        ))}
        <img
          src={avatarSrc}
          alt=""
          width={132}
          height={132}
          style={{ borderRadius: 999, border: "4px solid #262626" }}
        />
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <div style={{ fontFamily: "Clash Display", fontSize: 68, letterSpacing: "-0.02em" }}>
            {DATA.name}
          </div>
          <div style={{ fontSize: 34, color: "#a3a3a3", marginTop: 12 }}>{DATA.headline}</div>
          <div style={{ fontSize: 22, color: "#737373", marginTop: 28 }}>
            {`${DATA.url.replace("https://", "")} · Go · Rust · Python · Ethereum consensus · ML`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Clash Display", data: clash, weight: 600, style: "normal" },
        { name: "Cabinet Grotesk", data: cabinet, weight: 400, style: "normal" },
      ],
    },
  );
}
