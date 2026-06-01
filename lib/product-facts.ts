import { faqs } from "@/lib/faq-data"
import { ADOBE_EXCHANGE_URL, planOrder, pricingPlans } from "@/lib/plans"
import { siteUrl } from "@/lib/site-metadata"

export const productFacts = {
  name: "Sofile",
  company: "Sofile Tech LLC",
  tagline: "Your Cloud Storage. Native in Adobe.",
  summary:
    "Sofile is a cloud storage management plugin for Adobe Creative Cloud. Connect S3, Backblaze B2, Wasabi, Google Cloud Storage, Dropbox, and OneDrive, then browse, search, preview, and import media directly inside Premiere Pro, Audition, and After Effects.",
  storageProviders: [
    "Amazon S3",
    "Backblaze B2",
    "Wasabi",
    "Google Cloud Storage",
    "Dropbox",
    "Microsoft OneDrive",
    "IBM COS",
    "Google Drive",
  ],
  adobeApps: ["Adobe Premiere Pro", "Adobe Audition", "Adobe After Effects"],
  doesNotHostMedia: true,
  supportEmail: "info@sofile.io",
  adobeExchangeUrl: ADOBE_EXCHANGE_URL,
  publicPages: [
    { path: "/", label: "Homepage" },
    { path: "/video", label: "For video editors (Premiere Pro)" },
    { path: "/audio", label: "For audio professionals (Audition)" },
    { path: "/motion", label: "For motion designers (After Effects)" },
    { path: "/contact-sales", label: "Contact sales" },
    { path: "/privacy", label: "Privacy Policy" },
    { path: "/terms", label: "Terms of Service" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/sofileio",
    instagram: "https://www.instagram.com/sofileio",
  },
} as const

export function buildLlmsTxt(): string {
  const pricingLines = planOrder
    .map((planId) => {
      const plan = pricingPlans.find((entry) => entry.planId === planId)
      if (!plan) return null
      const period = plan.period ? ` ${plan.period}` : plan.priceSuffix ? ` ${plan.priceSuffix}` : ""
      return `- ${plan.name}: ${plan.price}${period} — ${plan.subtitle}`
    })
    .filter(Boolean)

  const pageLines = productFacts.publicPages.map(
    (page) => `- ${siteUrl}${page.path} — ${page.label}`,
  )

  const faqLines = faqs.map((faq) => `- Q: ${faq.question}\n  A: ${faq.answer}`)

  return `# ${productFacts.name}

> ${productFacts.tagline}

${productFacts.summary}

## Product facts

- Company: ${productFacts.company}
- Files stay on your storage providers; Sofile does not host media
- Adobe apps: ${productFacts.adobeApps.join(", ")}
- Storage providers: ${productFacts.storageProviders.join(", ")}
- Install: ${productFacts.adobeExchangeUrl}

## Pricing

${pricingLines.join("\n")}

## Key pages

${pageLines.join("\n")}

## FAQ

${faqLines.join("\n\n")}

## Support

- Email: ${productFacts.supportEmail}
- LinkedIn: ${productFacts.social.linkedin}
- Instagram: ${productFacts.social.instagram}

## Optional

- Full privacy policy: ${siteUrl}/privacy
- Full terms of service: ${siteUrl}/terms
`
}
