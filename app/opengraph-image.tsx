import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { defaultTitle } from "@/lib/site-metadata"

export const alt = defaultTitle
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

/** Matches `public/images/logo/sofile-logo.svg` viewBox aspect ratio. */
const LOGO_WIDTH = 105
const LOGO_HEIGHT = 28
const LOGO_RENDER_HEIGHT = 48
const LOGO_RENDER_WIDTH = Math.round((LOGO_WIDTH / LOGO_HEIGHT) * LOGO_RENDER_HEIGHT)

async function loadPublicAsset(relativePath: string, mimeType: string) {
  const data = await readFile(join(process.cwd(), "public", relativePath))
  return `data:${mimeType};base64,${data.toString("base64")}`
}

export default async function OpenGraphImage() {
  const logoSrc = await loadPublicAsset("images/logo/sofile-logo.svg", "image/svg+xml")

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
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logoSrc}
            alt="Sofile"
            height={LOGO_RENDER_HEIGHT}
            width={LOGO_RENDER_WIDTH}
            style={{
              display: "flex",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 920 }}>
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
            Search, preview, and import cloud media in Premiere Pro, Audition, and After
            Effects — without leaving your creative apps.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              gap: 12,
              borderRadius: 14,
              background: "#2563eb",
              padding: "18px 32px",
              fontSize: 28,
              fontWeight: 700,
              color: "#ffffff",
              boxShadow: "0 8px 32px rgba(37, 99, 235, 0.45)",
            }}
          >
            <span>Install Free on Adobe Exchange</span>
            <span style={{ display: "flex", fontSize: 32 }}>→</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#64748b" }}>www.sofile.io</div>
      </div>
    ),
    {
      ...size,
    },
  )
}
