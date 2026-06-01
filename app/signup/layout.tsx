import type { ReactNode } from "react"
import { noIndexMetadata } from "@/lib/site-metadata"

export const metadata = noIndexMetadata

export default function SignupLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
