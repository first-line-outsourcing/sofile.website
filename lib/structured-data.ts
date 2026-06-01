import { faqs } from "@/lib/faq-data"
import { ADOBE_EXCHANGE_URL } from "@/lib/plans"
import { defaultDescription, siteUrl } from "@/lib/site-metadata"

function parsePrice(price: string): number {
  const value = Number.parseFloat(price.replace(/[^0-9.]/g, ""))
  return Number.isFinite(value) ? value : 0
}

export function buildHomeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Sofile Tech LLC",
        alternateName: "Sofile",
        url: siteUrl,
        logo: `${siteUrl}/images/logo/sofile-logo.svg`,
        email: "info@sofile.io",
        sameAs: [
          "https://www.linkedin.com/company/sofileio",
          "https://www.instagram.com/sofileio",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Sofile",
        description: defaultDescription,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: "Sofile",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "macOS, Windows",
        description: defaultDescription,
        url: siteUrl,
        downloadUrl: ADOBE_EXCHANGE_URL,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        offers: [
          {
            "@type": "Offer",
            name: "Free",
            price: 0,
            priceCurrency: "USD",
            description: "Try Sofile with 1 connected storage provider.",
          },
          {
            "@type": "Offer",
            name: "Pro",
            price: parsePrice("$25"),
            priceCurrency: "USD",
            description: "For solo editors and freelancers.",
          },
          {
            "@type": "Offer",
            name: "Expert",
            price: parsePrice("$65"),
            priceCurrency: "USD",
            description: "For power users who need complete visibility and control.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  }
}
