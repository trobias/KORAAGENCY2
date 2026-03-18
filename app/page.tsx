import { Navbar } from '@/components/kora/navbar'
import { HeroSection } from '@/components/kora/hero-section'
import { TransformationSection } from '@/components/kora/transformation-section'
import { ServicesSection } from '@/components/kora/services-section'
import { HowItWorksSection } from '@/components/kora/how-it-works-section'
import { PhilosophySection } from '@/components/kora/philosophy-section'
import { SpecializationSection } from '@/components/kora/specialization-section'
import { TargetAudienceSection } from '@/components/kora/target-audience-section'
import { ResultsSection } from '@/components/kora/results-section'
import { FinalCtaSection } from '@/components/kora/final-cta-section'
import { Footer } from '@/components/kora/footer'

export default function KoraLandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TransformationSection />
      <ServicesSection />
      <HowItWorksSection />
      <PhilosophySection />
      <SpecializationSection />
      <TargetAudienceSection />
      <ResultsSection />
      <FinalCtaSection />
      <Footer />
    </main>
  )
}
