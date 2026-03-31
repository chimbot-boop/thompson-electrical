import type { Metadata } from 'next'
import Link from 'next/link'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Services | Thompson Electrical | Bromley',
  description:
    'Domestic rewiring, consumer unit replacement, EV charger installation and emergency callouts in Bromley. NICEIC approved.',
}

const services = [
  {
    title: 'Domestic Rewiring',
    description:
      'Full rewires for older properties, extensions, and loft conversions. We replace aluminium wiring, upgrade to current regulations, and leave the job neat.',
    href: '/services/domestic-rewiring',
  },
  {
    title: 'Consumer Unit Replacement',
    description:
      'Consumer unit replacement with modern metal-clad units fitted with RCBOs. Part P certificated, signed off with the local authority.',
    href: '/services/consumer-units',
  },
  {
    title: 'EV Charger Installation',
    description:
      'We assess your supply capacity, specify the right charger for your vehicle and property, and install to IET Code of Practice.',
    href: '/services/ev-chargers',
  },
  {
    title: 'Emergency Callouts',
    description:
      'Lost power, tripping breakers, unsafe installations — we respond to emergency callouts across Bromley and the surrounding area.',
    href: '/services/emergency',
  },
]

export default function ServicesPage() {
  return (
    <main className="bg-brand-black min-h-screen" data-testid="services-index-page">
      <NavBar />
      <section className="pt-32 pb-16 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-body text-xs uppercase tracking-widest text-brand-copper mb-4">What we do</p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] uppercase leading-tight text-brand-paper">
            Services
          </h1>
        </div>
      </section>

      <section className="py-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid sm:grid-cols-2 border border-brand-border">
            {services.map((service, i) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative bg-brand-surface border-b border-r border-brand-border even:border-r-0 sm:last:border-b-0 p-10 flex flex-col gap-4 hover:bg-brand-black transition-colors duration-150"
                data-testid={`services-index-card-${i}`}
              >
                <div className="absolute top-0 left-0 w-full h-0.5 bg-brand-copper opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                <h2 className="font-display font-semibold text-2xl uppercase text-brand-copper">
                  {service.title}
                </h2>
                <p className="font-body text-sm text-brand-steel flex-1 leading-relaxed">
                  {service.description}
                </p>
                <span className="font-body text-xs text-brand-paper/50 group-hover:text-brand-copper transition-colors duration-150">
                  Find out more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
