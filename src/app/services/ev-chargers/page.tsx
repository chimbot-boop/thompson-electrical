import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { ContactSection } from '@/components/ContactSection'
import { ServicePageHero } from '@/components/ServicePageHero'

export const metadata: Metadata = {
  title: 'EV Charger Installation | Thompson Electrical | Bromley',
  description:
    'EV charger installation in Bromley and Kent. IET Code of Practice compliant. NICEIC approved. Call Thompson Electrical on 020 8460 3312.',
}

export default function EVChargersPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />
      {/* Electric blue eyebrow for this page only */}
      <ServicePageHero
        eyebrow="EV Charging"
        eyebrowColour="electric"
        headline="EV Charger Installation"
        intro="We match the charger to your supply capacity and vehicle, not the other way round."
      />

      <section className="py-section bg-brand-black" data-testid="service-body">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="font-body text-brand-steel leading-relaxed space-y-6 text-lg">
            <p>
              Before specifying a charger, we assess your incoming supply capacity. A property with
              a 60A main fuse and existing load may need a different solution to one with a 100A
              supply and modest demand. Getting this right at the start means the installation
              performs correctly and you do not have nuisance tripping.
            </p>
            <p>
              We install tethered and untethered chargers from leading manufacturers. Where
              possible, we route cables through the roof space or floor void rather than surface
              trunking — the installation should look considered, not improvised.
            </p>
            <p>
              All EV charger installations are completed to the IET Code of Practice for Electric
              Vehicle Charging Equipment Installation. We issue the relevant certification on
              completion.
            </p>
            <p>
              We install across Bromley, Beckenham, Penge, West Wickham, Chislehurst, and
              surrounding areas. If you have bought an EV or are planning to, call us on{' '}
              <a
                href="tel:02084603312"
                className="text-[#0EA5E9] hover:text-brand-paper transition-colors duration-[150ms]"
              >
                020 8460 3312
              </a>{' '}
              to discuss your installation.
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
