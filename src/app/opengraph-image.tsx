import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "The Capital Guru - India&apos;s #1 Stock Market Signals Platform";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        fontSize: 48,
        background: "#0F0F0F",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px",
        fontFamily: "system-ui, -apple-system",
        color: "#E2E2E2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at 30% 50%, rgba(93, 214, 44, 0.08) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      {/* Main content */}
      <div
        style={{
          textAlign: "center",
          zIndex: 1,
        }}
      >
        {/* Logo text */}
        <div
          style={{
            fontSize: 72,
            fontWeight: "bold",
            marginBottom: 24,
            background: "linear-gradient(135deg, #5DD62C 0%, #6AF033 100%)",
            backgroundClip: "text",
            color: "transparent",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          The Capital Guru
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 600,
            marginBottom: 48,
            color: "#E2E2E2",
            lineHeight: 1.2,
            maxWidth: "100%",
          }}
        >
          India&apos;s #1 Stock Market Signals Platform
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "60px",
            justifyContent: "center",
            marginBottom: 48,
            fontSize: 28,
            color: "#888888",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#5DD62C", fontSize: 36, fontWeight: "bold" }}>
              87.3%
            </div>
            <div>Win Rate</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#5DD62C", fontSize: 36, fontWeight: "bold" }}>
              2,400+
            </div>
            <div>Members</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#5DD62C", fontSize: 36, fontWeight: "bold" }}>
              1,200+
            </div>
            <div>Signals</div>
          </div>
        </div>

        {/* Subtext */}
        <div
          style={{
            fontSize: 24,
            color: "#888888",
          }}
        >
          Real-time NSE & BSE signals on Telegram
        </div>
      </div>

      {/* Bottom green border */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "6px",
          background: "linear-gradient(90deg, #5DD62C 0%, #6AF033 100%)",
        }}
      />
    </div>,
    {
      ...size,
    },
  );
}
