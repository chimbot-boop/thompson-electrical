import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { ContactSection } from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact | Thompson Electrical | Bromley',
  description:
    'Contact Thompson Electrical. Call 020 8460 3312 or email info@thompsonelectrical.co.uk. NICEIC approved electricians in Bromley, Kent.',
}

export default function ContactPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />
      <div className="pt-16">
        <section className="py-section bg-brand-black border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <p className="font-body text-label uppercase tracking-widest text-brand-copper mb-3">
              Thompson Electrical
            </p>
            <h1 className="font-display font-bold text-display-xl uppercase text-brand-paper">
              Contact
            </h1>
          </div>
        </section>
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
