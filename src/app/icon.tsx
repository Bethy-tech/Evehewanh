import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#38234D",
          color: "#FAF8F5",
          borderRadius: "9999px",
          fontSize: 18,
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
        }}
      >
        S
      </div>
    ),
    { ...size }
  );
}
