import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#0B0B0B",
          padding: "64px 72px",
          borderTop: "10px solid #B3001B",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 12,
              backgroundColor: "#B3001B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: 44,
              fontWeight: 900,
            }}
          >
            R
          </div>
          <div
            style={{
              width: 2,
              height: 54,
              backgroundColor: "rgba(255,255,255,0.3)",
              display: "flex",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "0.14em",
                lineHeight: 1,
              }}
            >
              RUPAL
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 15,
                fontWeight: 700,
                color: "#D4D4D8",
                letterSpacing: "0.24em",
                marginTop: 8,
              }}
            >
              TECHNOLOGIES LIMITED
            </div>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <div
            style={{
              display: "flex",
              fontSize: 70,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Engineering the Future.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 400,
              color: "#D4D4D8",
              marginTop: 22,
              lineHeight: 1.4,
            }}
          >
            Software Engineering · AI & Automation · Cloud · UI/UX · Consulting · Databases
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 700,
              color: "#FF334E",
              letterSpacing: "0.02em",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              color: "#E4E4E7",
            }}
          >
            Lagos, Nigeria · rupaltechnologies.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
