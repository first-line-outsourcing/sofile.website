import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"
import { PrivacyPolicyContent } from "@/components/legal/privacy-policy-content"

export const metadata: Metadata = {
  title: "Privacy Policy — Sofile",
  description:
    "Learn how Sofile Tech LLC collects, uses, and protects your personal data.",
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="May 26, 2025" version="2.0">
      <PrivacyPolicyContent />
    </LegalPage>
  )
}
