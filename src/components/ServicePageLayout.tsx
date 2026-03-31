import Link from "next/link";
import Footer from "@/components/Footer";

interface ServicePageLayoutProps {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  accentClass?: string;
}

export function ServicePageLayout({
  eyebrow,
  title,
  children,
  accentClass = "text-brand-copper",
}: ServicePageLayoutProps) {
  return (
    <main className="bg-brand-black min-h-screen" data-testid="service-page">
      <section className="pt-32 pb-16 border-b border-brand-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0e06]/40 via-brand-black to-brand-black" />
        <div className="absolute top-0 right-0 w-96 h-64 bg-brand-copper/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
          <p className={`font-body text-label uppercase tracking-widest ${accentClass} mb-4`}>{eyebrow}</p>
          <h1 className="font-display font-bold text-display-xl uppercase text-brand-paper" data-testid="page-heading">
            {title}
          </h1>
        </div>
      </section>

      <section className="py-section-sm">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          {children}
        </div>
      </section>

      <section className="py-16 bg-brand-surface border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <p className="font-body text-label uppercase tracking-widest text-brand-copper mb-4">Ready to get started?</p>
          <h2 className="font-display font-bold text-display-lg uppercase text-brand-paper mb-8">Talk to us.</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:02084603312"
              className="bg-brand-copper hover:bg-brand-copper-hover text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms]"
              data-testid="service-cta-call"
            >
              Call 020 8460 3312
            </a>
            <Link
              href="/contact"
              className="border border-brand-copper text-brand-copper hover:bg-brand-copper hover:text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms]"
              data-testid="service-cta-contact"
            >
              Send a message
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
