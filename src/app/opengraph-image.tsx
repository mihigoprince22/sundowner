import { ImageResponse } from "next/og";

export const alt =
  "Sundowner — Restaurant (Kimihurura) & Sports Cafe (BK Arena), Kigali. Where Good Friends Meet.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded Open Graph card on Warm Sunlit Ivory (#FAF6F0) with #E69124 sunburst & #4A1C0E wordmark. */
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
            "radial-gradient(85% 75% at 50% 0%, rgba(230,145,36,0.20), transparent 68%), linear-gradient(180deg, #FAF6F0 0%, #EFE6DA 100%)",
          color: "#4A1C0E",
          fontFamily: "Georgia, serif",
          border: "18px solid #EFE6DA",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#C85A17",
            fontWeight: 700,
            fontFamily: "sans-serif",
          }}
        >
          Kimihurura Flagship · BK Arena Sports Cafe · Kigali
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 152,
            fontWeight: 700,
            marginTop: 18,
            color: "#4A1C0E",
            letterSpacing: -3,
          }}
        >
          <span style={{ color: "#E69124", marginRight: 16, fontSize: 120 }}>
            ☀
          </span>
          <span>sundowner</span>
        </div>

        <div
          style={{
            fontSize: 28,
            letterSpacing: 10,
            textTransform: "uppercase",
            marginTop: 22,
            color: "#6E4F43",
            fontFamily: "sans-serif",
            fontWeight: 600,
          }}
        >
          Where Good Friends Meet · After Dark | Bar &amp; Grill
        </div>
      </div>
    ),
    { ...size },
  );
}
