import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { ContactSection } from '@/components/ContactSection'
import { ServicePageHero } from '@/components/ServicePageHero'

export const metadata: Metadata = {
  title: 'Consumer Unit Replacement | Thompson Electrical | Bromley',
  description:
    'Consumer unit replacement in Bromley and Kent. Metal-clad units with RCBOs. Part P certificated. NICEIC approved. Call 020 8460 3312.',
}

export default function ConsumerUnitsPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />
      <ServicePageHero
        eyebrow="Services"
        headline="Consumer Unit Replacement"
        intro="Modern metal-clad units with RCBO protection on every circuit."
      />

      <section className="py-section bg-brand-black" data-testid="service-body">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="font-body text-brand-steel leading-relaxed space-y-6 text-lg">
            <p>
              The consumer unit — commonly called the fuse box — is the distribution point for
              every electrical circuit in your property. Older units with rewireable fuses or early
              MCBs without RCD protection no longer meet current regulations and can be refused by
              insurers on change of ownership.
            </p>
            <p>
              We replace consumer units with modern metal-clad units fitted with RCBOs —
              individual combined breaker and RCD devices on each circuit. RCBOs give you the best
              protection: a fault on one circuit trips only that circuit, not half the house.
            </p>
            <p>
              A consumer unit replacement typically takes one day. Power is off for most of the
              working day; we give you advance notice of the schedule so you can plan. On
              completion, we issue an Electrical Installation Certificate and notify the work to
              your local authority under Part P.
            </p>
            <p>
              We work throughout Bromley, Beckenham, Penge, West Wickham, and Chislehurst. Call{' '}
              <a
                href="tel:02084603312"
                className="text-brand-copper hover:text-[#D68B50] transition-colors duration-[150ms]"
              >
                020 8460 3312
              </a>{' '}
              to arrange a visit and written quote.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
