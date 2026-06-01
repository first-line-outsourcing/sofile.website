import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { AdobeCreativeCloudSection } from "@/components/adobe-creative-cloud"
import { CloudStorageProvidersSection } from "@/components/cloud-storage-providers"
import { ProblemSolution } from "@/components/problem-solution"
import { FeatureCards } from "@/components/feature-cards"
import { StorageInsights } from "@/components/storage-insights"
import { DailyOps } from "@/components/daily-ops"
import { TrustLogos } from "@/components/trust-logos"
import { Pricing } from "@/components/pricing"
import { ProviderCapabilities } from "@/components/provider-capabilities"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { StructuredData } from "@/components/structured-data"
import { buildHomeStructuredData } from "@/lib/structured-data"
import { pageMetadata, defaultDescription, defaultTitle } from "@/lib/site-metadata"

export const metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absoluteTitle: true,
})

export default function SofileLanding() {
  return (
    <>
      <StructuredData data={buildHomeStructuredData()} />
      <main className="min-h-screen bg-background">
        <Header />
        <HeroSection />
        <HowItWorks />
        <AdobeCreativeCloudSection />
        <CloudStorageProvidersSection />
        <ProblemSolution />
        <FeatureCards />
        <StorageInsights />
        <DailyOps />
        <TrustLogos />
        <Pricing />
        <ProviderCapabilities />
        <FAQ />
        <Footer />
      </main>
    </>
  )
}
