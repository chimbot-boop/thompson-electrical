import { NavBar } from '@/components/NavBar'
import { HeroSection } from '@/components/HeroSection'
import { TrustStrip } from '@/components/TrustStrip'
import { ServicesSection } from '@/components/ServicesSection'
import { EVChargerSection } from '@/components/EVChargerSection'
import { WhyThompsonSection } from '@/components/WhyThompsonSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <EVChargerSection />
      <WhyThompsonSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
