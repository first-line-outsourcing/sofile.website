import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site-metadata"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/login",
        "/signup",
        "/onboarding/",
        "/checkout/",
        "/provider-connected",
        "/provider-connection-failed",
        "/password-reset-success",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
