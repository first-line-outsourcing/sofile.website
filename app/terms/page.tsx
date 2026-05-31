import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"
import { TermsOfServiceContent } from "@/components/legal/terms-of-service-content"

export const metadata: Metadata = {
  title: "Terms of Service — Sofile",
  description:
    "Terms governing your access to and use of the Sofile platform and services.",
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="May 26, 2025"
      version="2.0"
      effectiveDate="May 26, 2025"
    >
      <TermsOfServiceContent />
    </LegalPage>
  )
}
