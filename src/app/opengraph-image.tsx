import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.title;

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#eef0f4", color: "#132238" }}>
        <div style={{ fontSize: 30, color: "#9333ea" }}>Open to Opportunities</div>
        <div style={{ fontSize: 78, fontWeight: 700, marginTop: 20 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#4c5a70" }}>Software Developer · Full Stack · Java</div>
      </div>
    ),
    size,
  );
}
