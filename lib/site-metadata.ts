import type { Metadata } from "next"

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.sofile.io"

export const siteName = "Sofile"

export const siteTagline = "Your Cloud Storage. Native in Adobe."

export const defaultTitle = `Sofile - ${siteTagline}`

export const defaultDescription =
  "Search, preview, and edit media from S3, Backblaze, or Dropbox without leaving your creative apps. The intelligent layer between cloud storage and Adobe Creative Cloud."

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: defaultTitle,
}

type PageMetadataOptions = {
  title: string
  description?: string
  path: string
  /** Use for titles that should not receive the `| Sofile` template suffix. */
  absoluteTitle?: boolean
  noIndex?: boolean
}

export const noIndexMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export function pageMetadata({
  title,
  description = defaultDescription,
  path,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = `${siteUrl}${path}`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  }
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Sofile",
  },
  description: defaultDescription,
  icons: {
    icon: [
      {
        url: "/icon-light-32x32-v2.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32-v2.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    siteName,
    type: "website",
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage.url],
  },
  alternates: {
    types: {
      "text/plain": "/llms.txt",
    },
  },
}
