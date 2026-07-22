import { ImageResponse } from "next/og";

export const alt = "Sundowner — Bar & Grill, Kimihurura, Kigali. Fire. Flavour. After dark.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded Open Graph card: night sky, rising sun glow, wordmark. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(120% 90% at 50% 130%, rgba(235,164,59,.45), transparent 60%), linear-gradient(180deg,#120F0E 0%, #1A1614 60%, #241E1B 100%)",
          color: "#F5ECDD",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 12,
            textTransform: "uppercase",
            color: "#EBA43B",
            fontWeight: 700,
          }}
        >
          Bar &amp; Grill · Kimihurura, Kigali
        </div>
        <div style={{ display: "flex", fontSize: 160, fontWeight: 600, marginTop: 20 }}>
          <span>Sun</span>
          <span style={{ fontStyle: "italic", color: "#F4C46A" }}>downer</span>
        </div>
        <div
          style={{
            fontSize: 32,
            letterSpacing: 18,
            textTransform: "uppercase",
            marginTop: 26,
            color: "#EFE3D0",
          }}
        >
          Fire · Flavour · After Dark
        </div>
      </div>
    ),
    { ...size },
  );
}
