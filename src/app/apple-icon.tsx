import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Icon used when the site is added to a phone home screen.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #7c8cff 0%, #2dd4bf 100%)",
          color: "#07080f",
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: -5,
        }}
      >
        FR
      </div>
    ),
    size,
  );
}
