import { ImageResponse } from "next/og";

export const alt = "SheCanReach — A safer path to trusted support";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "72px",
          color: "#27232C",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#38234D",
          }}
        >
          <span>SheCanReach</span>
          <span style={{ color: "#74538F", fontSize: 18 }}>
            BRUH-Enat Hackathon 2026 Prototype
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 64, lineHeight: 1.08, maxWidth: "960px", color: "#38234D" }}>
            A safer path to trusted support.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#77717C",
              maxWidth: "840px",
            }}
          >
            You deserve to be heard. You deserve support. You deserve choices.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            fontSize: 18,
            color: "#74538F",
            borderTop: "1px solid #E4DCEB",
            paddingTop: "24px",
          }}
        >
          <span>Support Directory</span>
          <span>&bull;</span>
          <span>AI Support Navigator</span>
          <span>&bull;</span>
          <span>Privacy &amp; Safety First</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
