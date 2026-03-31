import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Emergency Electrical Callouts | Thompson Electrical | Bromley',
  description:
    'Emergency electrician callouts in Bromley and surrounding areas. Tripping breakers, power loss, unsafe installations. NICEIC approved. Call 020 8460 3312.',
}

export default function EmergencyPage() {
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
            Emergency<br />Callouts
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-section">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="space-y-6 font-body text-lg text-brand-steel leading-relaxed">
            <p>
              Electrical faults do not keep office hours. If you have lost power to part of the
              property, have breakers tripping repeatedly, or have found something that looks
              unsafe, call us.
            </p>

            <p>
              Common emergency callouts include: a circuit that keeps tripping despite nothing
              obvious drawing from it, loss of power to a ring circuit, RCD tripping on reset,
              burning smell or scorch marks near a socket or fuse board, and water ingress into
              an electrical fitting.
            </p>

            <p>
              When you call, we will ask a few questions to understand the fault before we
              attend. This is not a delay — it lets us bring the right equipment. We carry
              diagnostic test equipment on every van and can usually identify the source of a
              fault on the first visit.
            </p>

            <p>
              We cover Bromley, Beckenham, Penge, West Wickham, and Chislehurst. For emergency
              callouts call{' '}
              <a
                href="tel:02084603312"
                className="text-brand-copper hover:text-brand-copper-hover transition-colors duration-150 font-semibold"
              >
                020 8460 3312
              </a>
              .
            </p>
          </div>

          {/* Key facts */}
          <div className="mt-16 grid sm:grid-cols-3 gap-0 border border-brand-border">
            {[
              { label: 'Diagnostic Kit', body: 'Test equipment on every van. Fault identified on the first visit where possible.' },
              { label: 'NICEIC', body: 'All remedial work certificated. No guess-and-fix.' },
              { label: 'Bromley & Kent', body: 'Covering Bromley, Beckenham, Penge, West Wickham, Chislehurst.' },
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
