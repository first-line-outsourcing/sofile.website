import React from "react"
import Script from "next/script"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { rootMetadata } from "@/lib/site-metadata"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// CookieYes handles Consent Mode v2: it fires gtag('consent', 'default', …)
// before GA4 loads and updates consent when the user responds to the banner.
const COOKIEYES_ID = process.env.NEXT_PUBLIC_COOKIEYES_SITE_ID
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export const metadata = rootMetadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {/* Must load before GA4 so consent defaults are set first */}
        {COOKIEYES_ID && (
          <Script
            id="cookieyes"
            src={`https://cdn-cookieyes.com/client_data/${COOKIEYES_ID}/script.js`}
            strategy="beforeInteractive"
          />
        )}

        {children}

        <Analytics />

        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}</Script>
          </>
        )}
      </body>
    </html>
  )
}
