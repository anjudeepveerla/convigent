import LandingHeader from "@/components/landing/header"
import LandingHero from "@/components/landing/hero"
import LandingFeatures from "@/components/landing/features"
import LandingPricing from "@/components/landing/pricing"
import LandingFooter from "@/components/landing/footer"
import VoiceDemoModal from "@/components/voice/demo-modal"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingHeader />
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingPricing />
      </main>
      <LandingFooter />
      <VoiceDemoModal />
    </div>
  )
}
