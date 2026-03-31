import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Consumer Unit Replacement | Thompson Electrical | Bromley',
  description:
    'Consumer unit replacement in Bromley. Metal-clad units with RCBO protection. NICEIC approved, Part P certificated. Call 020 8460 3312.',
}

export default function ConsumerUnitsPage() {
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
            Consumer Unit<br />Replacement
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-section">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="space-y-6 font-body text-lg text-brand-steel leading-relaxed">
            <p>
              The consumer unit — commonly called the fuse box — is the distribution point for
              every electrical circuit in your property. Older units with rewireable fuses or
              early MCBs without RCD protection no longer meet current regulations and can be
              refused by insurers on change of ownership.
            </p>

            <p>
              We replace consumer units with modern metal-clad units fitted with RCBOs —
              individual combined breaker and RCD devices on each circuit. RCBOs give you the
              best protection: a fault on one circuit trips only that circuit, not half the house.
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
                className="text-brand-copper hover:text-brand-copper-hover transition-colors duration-150"
              >
                020 8460 3312
              </a>{' '}
              to arrange a visit and written quote.
            </p>
          </div>

          {/* Key facts */}
          <div className="mt-16 grid sm:grid-cols-3 gap-0 border border-brand-border">
            {[
              { label: 'Metal-Clad Units', body: 'Modern enclosures with individual RCBO protection on every circuit.' },
              { label: 'One Day', body: 'Consumer unit replacement typically completed in a single working day.' },
              { label: 'Certificated', body: 'Part P notification and Electrical Installation Certificate issued.' },
            ].map((fact) => (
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
