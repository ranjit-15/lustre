import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Lustre — thoughtful guides for adult wellbeing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          backgroundColor: "#f5eae4",
          color: "#302526",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#8c4959",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 5,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 48,
              height: 48,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 24,
              backgroundColor: "#9c4f60",
              color: "#ffffff",
              fontSize: 27,
              letterSpacing: 0,
            }}
          >
            L
          </div>
          LUSTRE
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              color: "#8c4959",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            RELATIONSHIPS · CONSENT · WELLBEING
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.08,
            }}
          >
            <span>A little less guessing.</span>
            <span>A little more talking.</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: "#76696a",
          }}
        >
          Thoughtful, adults-only guides with trusted resources.
        </div>
      </div>
    ),
    { ...size },
  );
}
