import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Domestic Rewiring | Thompson Electrical | Bromley',
  description:
    'Full domestic rewiring for older properties, extensions, and loft conversions in Bromley and surrounding areas. NICEIC approved. Call 020 8460 3312.',
}

export default function DomesticRewiringPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />

      {/* Page hero */}
      <section className="pt-32 pb-16 border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <p className="font-body text-xs uppercase tracking-widest text-brand-copper mb-4">
            Services
          </p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] uppercase leading-tight text-brand-paper">
            Domestic<br />Rewiring
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-section">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="space-y-6 font-body text-lg text-brand-steel leading-relaxed">
            <p>
              A full rewire means replacing every circuit in the property — from the consumer unit
              out to every socket, light fitting, and fixed appliance connection. It is usually
              necessary when the existing wiring is aluminium (common in properties built in the
              1960s and 70s), when there is no earthing on the ring circuits, or when a property
              is being substantially renovated.
            </p>

            <p>
              We start with an assessment. We look at the existing installation, identify what
              needs replacing and what is still serviceable, and give you a written quote before
              any work begins.
            </p>

            <p>
              The job is planned around you. We work room by room where the layout allows, so
              that large parts of the house remain usable while we work. We chase cables where
              required, use trunking where a client prefers it, and leave the job ready for
              plastering and decoration. We do not do the plaster work — that is a separate
              trade — but we work in a way that makes the plasterer&apos;s job straightforward.
            </p>

            <p>
              Every rewire is certificated. An Electrical Installation Certificate is issued on
              completion. The work is notified to your local authority under Part P of the
              Building Regulations.
            </p>

            <p>
              Thompson Electrical has been rewiring domestic properties in Bromley since 2008.
              Call us on{' '}
              <a
                href="tel:02084603312"
                className="text-brand-copper hover:text-brand-copper-hover transition-colors duration-150"
              >
                020 8460 3312
              </a>{' '}
              or use the form below to describe your project.
            </p>
          </div>

          {/* Key facts */}
          <div className="mt-16 grid sm:grid-cols-3 gap-0 border border-brand-border">
            {[
              { label: 'Certificated', body: 'Electrical Installation Certificate issued on completion.' },
              { label: 'Part P Notified', body: 'Work notified to your local authority as required by Building Regulations.' },
              { label: 'Est. 2008', body: 'Nearly 20 years rewiring domestic properties across Bromley and Kent.' },
            ].map((fact, i) => (
              <div
                key={fact.label}
                className="p-6 bg-brand-surface border-r border-brand-border last:border-r-0"
              >
                <h3 className="font-display font-semibold text-xl uppercase text-brand-copper mb-2">
                  {fact.label}
                </h3>
                <p className="font-body text-sm text-brand-steel leading-relaxed">{fact.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
