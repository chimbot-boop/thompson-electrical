import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'
import { Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'EV Charger Installation | Thompson Electrical | Bromley',
  description:
    'EV charger installation in Bromley and surrounding areas. Supply assessment, IET Code of Practice, certificated installation. NICEIC approved. Call 020 8460 3312.',
}

export default function EVChargersPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />

      {/* Page hero */}
      <section className="pt-32 pb-16 border-b border-brand-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-electric/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={12} className="text-brand-electric" />
            <p className="font-body text-xs uppercase tracking-widest text-brand-electric">
              EV Charging
            </p>
          </div>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] uppercase leading-tight text-brand-paper">
            EV Charger<br />Installation
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-section">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="space-y-6 font-body text-lg text-brand-steel leading-relaxed">
            <p>
              Installing an EV charger is not complicated, but doing it properly requires
              assessing your current supply and matching the charger to what your property can
              safely deliver. We start every job by checking your supply capacity and the
              existing consumer unit before specifying equipment.
            </p>

            <p>
              We keep cable runs internal where the building allows, avoid surface-mounted
              trunking where it is not necessary, and work to the IET Code of Practice for
              Electric Vehicle Charging Equipment Installation. The charger is earthed, bonded
              where required, and certificated on completion.
            </p>

            <p>
              We install a range of 7kW and 22kW units and work with the major charger
              manufacturers. If you have a specific charger in mind, we will tell you whether
              your supply can support it before you commit to purchasing.
            </p>

            <p>
              Thompson Electrical covers Bromley, Beckenham, Penge, West Wickham, and
              Chislehurst. Call{' '}
              <a
                href="tel:02084603312"
                className="text-brand-electric hover:text-brand-electric/80 transition-colors duration-150"
              >
                020 8460 3312
              </a>{' '}
              to arrange a survey.
            </p>
          </div>

          {/* Key facts — electric blue accents for EV page only */}
          <div className="mt-16 grid sm:grid-cols-3 gap-0 border border-brand-electric/20">
            {[
              { label: 'Supply Assessed', body: 'We check your capacity before specifying equipment. No over-selling.' },
              { label: 'IET Compliant', body: 'Work carried out to IET Code of Practice for EV charging.' },
              { label: 'Certificated', body: 'Full certification and sign-off on every installation.' },
            ].map((fact, i) => (
              <div
                key={fact.label}
                className="p-6 bg-brand-surface border-r border-brand-electric/20 last:border-r-0"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={12} className="text-brand-electric flex-shrink-0" />
                  <h3 className="font-display font-semibold text-xl uppercase text-brand-paper">
                    {fact.label}
                  </h3>
                </div>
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
