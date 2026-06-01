import { AuthShell } from "@/components/auth/auth-shell"
import {
  ContactSalesForm,
  ContactSalesPageHeader,
} from "@/components/auth/contact-sales-form"
import { pageMetadata } from "@/lib/site-metadata"

export const metadata = pageMetadata({
  title: "Contact Sales",
  description:
    "Talk to the Sofile team about team plans, enterprise workflows, and Adobe cloud storage integrations.",
  path: "/contact-sales",
})

export default function ContactSalesPage() {
  return (
    <AuthShell>
      <ContactSalesPageHeader />
      <ContactSalesForm />
    </AuthShell>
  )
}
