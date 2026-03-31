import type { Metadata } from 'next'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact | Thompson Electrical | Bromley',
  description:
    'Contact Thompson Electrical in Bromley. Call 020 8460 3312 or email info@thompsonelectrical.co.uk. NICEIC approved domestic electricians.',
}

export default function ContactPage() {
  return (
    <main className="bg-brand-black min-h-screen">
      <NavBar />

      {/* Page hero */}
      <section className="pt-32 pb-12 border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <p className="font-body text-xs uppercase tracking-widest text-brand-copper mb-4">
            Thompson Electrical
          </p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] uppercase leading-tight text-brand-paper">
            Get in touch.
          </h1>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
