import { ImageResponse } from "next/og"

export const alt = "Sofile — Your Cloud Storage. Native in Adobe."
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px",
          background: "linear-gradient(135deg, #0a0a0b 0%, #111827 55%, #1e1b4b 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "linear-gradient(135deg, #3b82f6, #6366f1)",
            }}
          />
          Sofile
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Your Cloud Storage.</span>
            <span style={{ color: "#60a5fa" }}> Native in Adobe.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#94a3b8",
              maxWidth: 820,
            }}
          >
            Search, preview, and import media from S3, Backblaze, Dropbox, and more — directly
            inside Premiere Pro, Audition, and After Effects.
          </div>
        </div>

        <div style={{ fontSize: 22, color: "#64748b" }}>www.sofile.io</div>
      </div>
    ),
    {
      ...size,
    },
  )
}
