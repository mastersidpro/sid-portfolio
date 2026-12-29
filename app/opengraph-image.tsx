import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";
export const alt = profile.name + " — " + profile.role;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#091e1a",
        color: "#f1f8ef",
        padding: 80,
        width: "100%",
        height: "100%",
        fontSize: 38,
      }}
    >
      {profile.name}
      <div style={{ fontSize: 98, letterSpacing: -5, lineHeight: 1.02 }}>
        {profile.headline}
      </div>
      <span style={{ color: "#50e1ae" }}>{profile.role}</span>
    </div>,
    size,
  );
}
