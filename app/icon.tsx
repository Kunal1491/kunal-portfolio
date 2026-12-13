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
          backgroundColor: "#070c17",
          borderRadius: 6,
          border: "1.5px solid #2563eb",
          color: "#f8fafc",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        KN
      </div>
    ),
    {
      ...size,
    }
  );
}
