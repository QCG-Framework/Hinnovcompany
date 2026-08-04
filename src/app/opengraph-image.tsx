import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "H INNOV LLC — Certification before autonomy";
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
          background: "#0a0a0a",
          color: "#f5f5f5",
          padding: "64px 72px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 28,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#a3a3a3"
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 14,
              border: "1px solid rgba(45,212,191,0.45)",
              background: "#111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ecfeff",
              fontSize: 28,
              fontWeight: 700
            }}
          >
            H
          </div>
          H INNOV LLC
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.05,
              fontWeight: 700,
              maxWidth: 920,
              letterSpacing: "-0.03em"
            }}
          >
            Certification before autonomy.
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: "#a3a3a3",
              maxWidth: 880
            }}
          >
            IAG research and deterministic certification — evidence in,
            reproducible verdicts out.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#737373",
            fontSize: 22
          }}
        >
          <span style={{ color: "#2dd4bf" }}>Deep tech · Delaware, USA</span>
          <span>florn.dev</span>
        </div>
      </div>
    ),
    size
  );
}
