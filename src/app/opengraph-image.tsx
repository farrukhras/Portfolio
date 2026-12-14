import { ImageResponse } from "next/og";

export const alt = "Farrukh Rasool, full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #07080f 45%, #1b2150 100%)",
          color: "#f2f3f8",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#7c8cff" }}>Full-stack engineer</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>Farrukh Rasool</div>
          <div style={{ marginTop: 16, fontSize: 38, color: "#8c8b86" }}>
            Full-stack engineer shipping safety-critical software for 2M+ users
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#2dd4bf" }}>
          Angular · Rails · React · Next.js · AWS
        </div>
      </div>
    ),
    size,
  );
}
