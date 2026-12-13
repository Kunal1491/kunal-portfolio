import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt =
  "Kunal Nikam — Senior Mobile Application Developer (React Native & Flutter)";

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
          padding: "64px 72px",
          backgroundColor: "#070c17",
          color: "#f8fafc",
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(37, 99, 235, 0.28), transparent 48%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                backgroundColor: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              KN
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "#cbd5e1",
              }}
            >
              {portfolioData.identity.brandLabel}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(59, 130, 246, 0.45)",
              backgroundColor: "rgba(37, 99, 235, 0.14)",
              color: "#93c5fd",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            {`${portfolioData.identity.locationShort} • ${portfolioData.identity.experienceYears}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            {portfolioData.identity.title}
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: "#94a3b8",
              maxWidth: "920px",
            }}
          >
            Building reliable, scalable cross-platform Android &amp; iOS
            applications with React Native and Flutter.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          {["React Native", "Flutter", "TypeScript", "Dart", "Java"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  padding: "10px 18px",
                  borderRadius: 10,
                  backgroundColor: "#0e1629",
                  border: "1px solid #1c2a4a",
                  color: "#e2e8f0",
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
