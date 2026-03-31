import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { ContactSection } from '@/components/ContactSection'
import { ServicePageHero } from '@/components/ServicePageHero'

export const metadata: Metadata = {
  title: 'Domestic Rewiring | Thompson Electrical | Bromley',
  description:
    'Full domestic rewiring in Bromley and Kent. NICEIC approved. Part P certificated. Call Thompson Electrical on 020 8460 3312.',
}

export default function DomesticRewiringPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />
      <ServicePageHero
        eyebrow="Services"
        headline="Domestic Rewiring"
        intro="Full rewires for older properties, extensions, and loft conversions."
      />

      <section className="py-section bg-brand-black" data-testid="service-body">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="prose prose-lg max-w-none font-body text-brand-steel leading-relaxed space-y-6">
            <p>
              A full rewire means replacing every circuit in the property — from the consumer unit
              out to every socket, light fitting, and fixed appliance connection. It is usually
              necessary when the existing wiring is aluminium (common in properties built in the
              1960s and 70s), when there is no earthing on the ring circuits, or when a property is
              being substantially renovated.
            </p>
            <p>
              We start with an assessment. We look at the existing installation, identify what needs
              replacing and what is still serviceable, and give you a written quote before any work
              begins.
            </p>
            <p>
              The job is planned around you. We work room by room where the layout allows, so that
              large parts of the house remain usable while we work. We chase cables where required,
              use trunking where a client prefers it, and leave the job ready for plastering and
              decoration. We do not do the plaster work — that is a separate trade — but we work in
              a way that makes the plasterer&apos;s job straightforward.
            </p>
            <p>
              Every rewire is certificated. An Electrical Installation Certificate is issued on
              completion. The work is notified to your local authority under Part P of the Building
              Regulations.
            </p>
            <p>
              Thompson Electrical has been rewiring domestic properties in Bromley since 2008. Call
              us on{' '}
              <a
                href="tel:02084603312"
                className="text-brand-copper hover:text-[#D68B50] transition-colors duration-[150ms]"
              >
                020 8460 3312
              </a>{' '}
              or use the form below to describe your project.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
