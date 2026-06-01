import { Fragment } from "react"
import { Shield, Lock, Key, Fingerprint } from "lucide-react"

const providers = [
  { name: "AWS S3", src: "/images/icons/icon_awss3.svg" },
  { name: "Backblaze", src: "/images/icons/icon_backblaze.svg" },
  { name: "Wasabi", src: "/images/icons/icon_wasabi.svg" },
  { name: "Google Cloud", src: "/images/icons/icon_googlecloud.svg" },
  { name: "Dropbox", src: "/images/icons/icon_dropbox.svg" },
]

const securityPoints = [
  { icon: Lock, text: "AES-256 encryption" },
  { icon: Fingerprint, text: "OAuth2-powered authentication. Your identity stays yours." },
  { icon: Key, text: "Direct API access — your data never passes through us" },
]

const testimonials = [
  {
    quote: "Finally, I can actually find my footage without downloading everything first.",
    author: "Sarah M.",
    role: "Freelance Editor",
  },
  {
    quote: "The Share Project feature alone saved us hours of 'Media Offline' troubleshooting.",
    author: "James K.",
    role: "Post-Production Lead",
  },
  {
    quote: "Switched from a $500/mo MAM to Sofile. Does 80% of what I need at a fraction of the cost.",
    author: "Mike R.",
    role: "Studio Owner",
  },
]

export function TrustLogos() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 space-y-12">
        <div className="text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-chart-2/30 bg-chart-2/10 px-4 py-2 text-sm text-chart-2">
            <Shield className="h-4 w-4" />
              Secure by Design
          </div>
          <h2 className="text-3xl font-semibold tracking-wide text-foreground md:text-4xl">
            Direct connection via official APIs. <span className="text-muted-foreground">We don't store your files —<br/>we just make them visible.</span>
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Files stay in your cloud. Credentials are encrypted. We only provide the interface.
          </p>
        </div>

        {/* Security block */}
        <div className="mx-auto max-w-4xl px-6 mb-20" style={{ animationDelay: "0.06s" }}>
          <div className="flex flex-col items-center sm:flex-row sm:items-stretch sm:justify-center">
            {securityPoints.map((point, i) => (
              <Fragment key={point.text}>
                {i > 0 && (
                  <div
                    className="my-5 h-px w-10 shrink-0 bg-gradient-to-r from-transparent via-white/20 to-transparent sm:my-auto sm:mx-5 sm:h-10 sm:w-px sm:bg-gradient-to-b"
                    aria-hidden
                  />
                )}
                <div className="group flex flex-1 flex-col items-center px-4 py-3 text-center">
                  <div className="flex flex-col items-center gap-2 pt-2 pb-4 sm:pt-5 sm:pb-7">
                    <div className="flex h-11 w-11 items-center justify-center">
                      <point.icon className="h-6 w-6 text-chart-2 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="text-base leading-relaxed text-foreground/60">
                      {point.text}
                    </span>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        {/* Testimonials intentionally hidden for now. */}

        {/* Storage provider logos intentionally hidden for now. */}
      </div>
    </section>
  )
}
