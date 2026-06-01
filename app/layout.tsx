import React from "react"
import Script from "next/script"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { rootMetadata } from "@/lib/site-metadata"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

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
      <head>
        {/*
         * 1. GCM consent defaults — must be the very first script so no Google
         *    tag fires before consent state is established.
         */}
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){window.dataLayer.push(arguments);}
        `}} />
        {/*
         * 2. CookieYes — plain <script> tag as recommended by CookieYes docs.
         *    The Next.js <Script> component queues beforeInteractive scripts via
         *    self.__next_s in <body>, which breaks the required load order.
         */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        {COOKIEYES_ID && <script src={`https://cdn-cookieyes.com/client_data/${COOKIEYES_ID}/script.js`} />}
      </head>
      <body className="font-sans antialiased">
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
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);}
              window.gtag('js', new Date());
              window.gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}</Script>
          </>
        )}
      </body>
    </html>
  )
}
