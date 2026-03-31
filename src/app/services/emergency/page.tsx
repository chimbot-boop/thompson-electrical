import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { ContactSection } from '@/components/ContactSection'
import { ServicePageHero } from '@/components/ServicePageHero'

export const metadata: Metadata = {
  title: 'Emergency Electrical Callouts | Thompson Electrical | Bromley',
  description:
    'Emergency electrical callouts in Bromley and Kent. Tripping breakers, power loss, unsafe installations. NICEIC approved. Call 020 8460 3312.',
}

export default function EmergencyPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />
      <ServicePageHero
        eyebrow="Services"
        headline="Emergency Callouts"
        intro="Electrical faults and power loss across Bromley and surrounding areas."
      />

      <section className="py-section bg-brand-black" data-testid="service-body">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="font-body text-brand-steel leading-relaxed space-y-6 text-lg">
            <p>
              A tripping breaker that will not reset, a section of the house with no power, or a
              smell of burning from an outlet — these are situations that need a qualified
              electrician, not a wait of several days for a routine appointment.
            </p>
            <p>
              We respond to emergency callouts across Bromley and the surrounding area. We carry
              common parts and can diagnose most fault conditions on a first visit. Where the fault
              requires parts that need to be ordered, we make the installation safe and return to
              complete the repair.
            </p>
            <p>
              We do not charge for a call-out and then refuse to fix anything until you pay for a
              full survey. We diagnose the fault, tell you what it will cost to fix, and proceed
              when you are happy to proceed.
            </p>
            <p>
              For emergencies, call{' '}
              <a
                href="tel:02084603312"
                className="text-brand-copper hover:text-[#D68B50] transition-colors duration-[150ms] font-semibold"
              >
                020 8460 3312
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
