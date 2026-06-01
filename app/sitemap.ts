import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site-metadata"

const publicRoutes: Array<{
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  priority: number
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/video", changeFrequency: "monthly", priority: 0.9 },
  { path: "/audio", changeFrequency: "monthly", priority: 0.9 },
  { path: "/motion", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact-sales", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return publicRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
