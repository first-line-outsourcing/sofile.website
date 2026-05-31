import type { ReactNode } from "react"
import { noIndexMetadata } from "@/lib/site-metadata"

export const metadata = noIndexMetadata

export default function PasswordResetSuccessLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
