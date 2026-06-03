import Image from "next/image"
import {
  BarChart3,
  Check,
  Layers3,
  Link2,
  Search,
  Sparkles,
  Tags,
  Users,
  X,
  Image as ImageIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  capabilityStatusLabels,
  providerCapabilities,
  providerColumns,
  type CapabilityStatus,
  type ProviderColumnId,
} from "@/lib/provider-capabilities"

const rowHoverCell =
  "bg-background transition-colors group-hover:bg-white/[0.04]"

const providerLogos: Partial<Record<ProviderColumnId, { src: string; alt: string }[]>> = {
  s3: [
    { src: "/images/icons/icon_awss3.svg", alt: "AWS S3" },
    { src: "/images/icons/icon_backblaze.svg", alt: "Backblaze B2" },
    { src: "/images/icons/icon_ibmcos.svg", alt: "IBM COS" },
  ],
  gcs: [{ src: "/images/icons/icon_gcs.svg", alt: "Google Cloud Storage" }],
  dropbox: [{ src: "/images/icons/icon_dropbox.svg", alt: "Dropbox" }],
  googleDrive: [{ src: "/images/icons/icon_googledrive.svg", alt: "Google Drive" }],
  oneDrive: [{ src: "/images/icons/icon_onedrive.svg", alt: "OneDrive" }],
}

function StatusIcon({ status }: { status: CapabilityStatus }) {
  if (status === "notAvailable") {
    return (
      <span
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-muted-foreground/55"
        aria-hidden
      >
        <X className="h-3.5 w-3.5" strokeWidth={2.25} />
      </span>
    )
  }

  return (
    <span
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-chart-2/30 bg-chart-2/[0.07] text-chart-2"
      aria-hidden
    >
      <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
    </span>
  )
}

function CapabilityStatusDisplay({ status }: { status: CapabilityStatus }) {
  const label = capabilityStatusLabels[status]

  if (status === "notAvailable" || status === "available") {
    return (
      <div className="flex flex-col items-center justify-center">
        <StatusIcon status={status} />
        <span className="sr-only">{label}</span>
      </div>
    )
  }

  return (
    <div className="flex max-w-[11rem] flex-col items-center justify-center gap-2 text-center">
      <StatusIcon status={status} />
      <span className="text-sm leading-relaxed text-chart-2/80">{label}</span>
    </div>
  )
}

function CapabilityMobileStatusDisplay({ status }: { status: CapabilityStatus }) {
  const label = capabilityStatusLabels[status]

  if (status === "notAvailable" || status === "available") {
    return (
      <div className="flex items-center justify-end">
        <StatusIcon status={status} />
        <span className="sr-only">{label}</span>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-end gap-2">
      <span className="text-sm leading-relaxed text-foreground/85">{label}</span>
      <StatusIcon status={status} />
    </div>
  )
}

function CapabilityCell({ status }: { status: CapabilityStatus }) {
  return (
    <div className="flex min-h-[3.75rem] items-center justify-center px-3 py-4 sm:px-4">
      <CapabilityStatusDisplay status={status} />
    </div>
  )
}

function ProviderColumnHeader({
  title,
  subtext,
  columnId,
  isLast = false,
}: {
  title: string
  subtext?: string
  columnId: ProviderColumnId
  isLast?: boolean
}) {
  const logos = providerLogos[columnId]

  return (
    <th
      className={cn(
        "px-2 py-4 text-center align-top",
        rowHoverCell,
        !isLast && "border-r border-white/[0.08]"
      )}
    >
      <div className="flex flex-col items-center">
        <div className="flex h-7 items-center justify-center gap-1.5">
          {logos?.map((logo) => (
            <Image
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              width={20}
              height={20}
              className="h-5 w-5 opacity-80"
            />
          )) ?? null}
        </div>
        <span className="mt-1 block text-lg font-semibold text-foreground">
          {title}
        </span>
        {subtext && (
          <span className="mt-1 font-semibold block text-xs leading-snug text-muted-foreground">
            {subtext}
          </span>
        )}
      </div>
    </th>
  )
}

function CapabilityMobileCard({
  name,
  description,
  values,
}: {
  name: string
  description: string
  values: { column: string; status: CapabilityStatus }[]
}) {
  const Icon = capabilityIcons[name] ?? Sparkles
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex items-start gap-3">
        <span className="sofile-glass-check-circle mt-0.5 pt-0.5 md:pt-0">
          <Icon className="h-4.5 w-4.5 text-primary/90 md:h-3.5 md:w-3.5" aria-hidden />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-foreground md:text-sm">{name}</h3>
          <p className="mt-1 text-sm text-muted-foreground md:text-xs">{description}</p>
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {values.map(({ column, status }) => (
          <li
            key={column}
            className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3 first:border-t-0 first:pt-0"
          >
            <span className="text-sm text-muted-foreground md:text-xs">{column}</span>
            <div className="min-w-[12rem] shrink-0 text-right">
              <CapabilityMobileStatusDisplay status={status} />
            </div>
          </li>
        ))}
      </ul>
    </article>
  )
}

const capabilityIcons: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  "Instant Search": Search,
  "Thumbnail Previews": ImageIcon,
  "Presentation Links": Link2,
  "Shared Projects": Users,
  "Storage Insights": BarChart3,
  "Sidecar Metadata (MAM-lite)": Tags,
  "Bulk Rename & Normalize": Layers3,
  "Advanced Optimization": Sparkles,
}

export function ProviderCapabilities() {
  return (
    <section id="provider-capabilities" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            Providers
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Storage Provider Capabilities
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
            Sofile works with a variety of cloud storage providers. Capabilities vary
            depending on each provider&apos;s native APIs and storage model.
          </p>
        </div>

        {/* Desktop / tablet table */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl bg-background shadow-[0_0_48px_rgba(59,130,246,0.08)] md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
              <colgroup>
                <col style={{ width: "20rem" }} />
                {providerColumns.map((col) => (
                  <col key={col.id} />
                ))}
              </colgroup>
              <thead>
                <tr className="group">
                  <th
                    className={cn(
                      "sticky left-0 z-20 border-r border-white/[0.08] px-3 py-4 text-left backdrop-blur-sm sm:px-4",
                      rowHoverCell
                    )}
                  >
                    <span className="pl-7 text-xl font-medium text-foreground">
                      Capability
                    </span>
                  </th>
                  {providerColumns.map((col, colIndex) => (
                    <ProviderColumnHeader
                      key={col.id}
                      columnId={col.id}
                      title={col.title}
                      subtext={col.subtext}
                      isLast={colIndex === providerColumns.length - 1}
                    />
                  ))}
                </tr>
              </thead>
              <tbody>
                {providerCapabilities.map((row) => (
                  <tr key={row.name} className="group">
                    <td
                      className={cn(
                        "sticky left-0 z-10 border-r border-white/[0.08] px-3 py-3 backdrop-blur-sm sm:px-4",
                        rowHoverCell
                      )}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="sofile-glass-check-circle mt-0.5 shrink-0">
                          {(() => {
                            const Icon = capabilityIcons[row.name] ?? Sparkles
                            return <Icon className="h-4 w-4 text-primary/90" aria-hidden />
                          })()}
                        </span>
                        <div className="min-w-0">
                          <p className="text-base font-semibold leading-snug text-foreground">
                            {row.name}
                          </p>
                          <p className="mt-1 text-sm leading-snug text-muted-foreground">
                            {row.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    {providerColumns.map((col, colIndex) => (
                      <td
                        key={col.id}
                        className={cn(
                          rowHoverCell,
                          colIndex < providerColumns.length - 1 &&
                            "border-r border-white/[0.08]"
                        )}
                      >
                        <CapabilityCell status={row[col.id]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile stacked cards */}
        <div className="mt-10 space-y-4 md:hidden">
          {providerCapabilities.map((row) => (
            <CapabilityMobileCard
              key={row.name}
              name={row.name}
              description={row.description}
              values={providerColumns.map((col) => ({
                column: col.title,
                status: row[col.id],
              }))}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
