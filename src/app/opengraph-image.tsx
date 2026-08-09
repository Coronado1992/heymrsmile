import { ImageResponse } from "next/og";
import { company } from "@/data/site-content";

export const alt = `${company.name} — Creative Studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#151515",
          color: "#f4f1ea",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "3px solid #f4c542",
            }}
          />
          <span style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
            Hey Mr Smile
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1, maxWidth: 980 }}>
          Joyful ideas. Memorable images. Brands people love.
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#a8a8a8" }}>
          heymrsmile.com
        </div>
      </div>
    ),
    { ...size }
  );
}
