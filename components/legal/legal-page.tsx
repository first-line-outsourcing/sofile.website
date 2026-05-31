import type { ReactNode } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

type LegalPageProps = {
  title: string
  lastUpdated: string
  version: string
  effectiveDate?: string
  children: ReactNode
}

export function LegalPage({
  title,
  lastUpdated,
  version,
  effectiveDate,
  children,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <article className="mx-auto max-w-3xl px-6 pt-28 pb-16 md:pt-36 md:pb-24">
        <header className="mb-10 border-b border-border/50 pb-8">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Legal
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {title}
          </h1>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
            <div>
              <dt className="sr-only">Last updated</dt>
              <dd>Last updated: {lastUpdated}</dd>
            </div>
            <div>
              <dt className="sr-only">Version</dt>
              <dd>Version: {version}</dd>
            </div>
            {effectiveDate ? (
              <div>
                <dt className="sr-only">Effective date</dt>
                <dd>Effective date: {effectiveDate}</dd>
              </div>
            ) : null}
          </dl>
        </header>

        <div className="legal-prose">{children}</div>
      </article>

      <Footer />
    </main>
  )
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

export function LegalSubsection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <h3 className="text-base font-medium text-foreground">{title}</h3>
      <div className="mt-3 space-y-4">{children}</div>
    </div>
  )
}

export function LegalParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="text-pretty leading-relaxed text-muted-foreground">{children}</p>
  )
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 text-muted-foreground marker:text-primary/70">
      {items.map((item, index) => (
        <li key={index} className="leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function LegalLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  const isExternal = href.startsWith("http")

  if (isExternal) {
    return (
      <a
        href={href}
        className="text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      href={href}
      className="text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
    >
      {children}
    </Link>
  )
}
