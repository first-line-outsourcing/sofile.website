import { LegalPage } from "@/components/legal/legal-page"
import { PrivacyPolicyContent } from "@/components/legal/privacy-policy-content"
import { pageMetadata } from "@/lib/site-metadata"

export const metadata = pageMetadata({
  title: "Privacy Policy — Sofile",
  description:
    "Learn how Sofile Tech LLC collects, uses, and protects your personal data.",
  path: "/privacy",
  absoluteTitle: true,
})

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="May 26, 2025" version="2.0">
      <PrivacyPolicyContent />
    </LegalPage>
  )
}
