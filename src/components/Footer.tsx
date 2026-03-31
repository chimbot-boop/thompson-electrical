import Link from 'next/link'

const serviceLinks = [
  { label: 'Domestic Rewiring', href: '/services/domestic-rewiring' },
  { label: 'Consumer Units', href: '/services/consumer-units' },
  { label: 'EV Charger Installation', href: '/services/ev-chargers' },
  { label: 'Emergency Callouts', href: '/services/emergency' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-border py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-xl uppercase tracking-widest text-brand-paper mb-3">
              Thompson <span className="text-brand-copper">Electrical</span>
            </p>
            <p className="font-body text-sm text-brand-steel leading-relaxed">
              NICEIC Approved Contractor<br />
              Est. 2008 · Bromley, Kent
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="font-body text-xs uppercase tracking-widest text-brand-copper mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="font-body text-sm text-brand-steel hover:text-brand-paper transition-colors duration-150"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-xs uppercase tracking-widest text-brand-copper mb-5">
              Contact
            </p>
            <a
              href="tel:02084603312"
              className="block font-body text-sm text-brand-steel hover:text-brand-paper transition-colors duration-150 mb-2"
            >
              020 8460 3312
            </a>
            <a
              href="mailto:info@thompsonelectrical.co.uk"
              className="block font-body text-sm text-brand-steel hover:text-brand-paper transition-colors duration-150"
            >
              info@thompsonelectrical.co.uk
            </a>
            <div className="mt-6">
              <p className="font-body text-xs text-brand-steel/50 leading-relaxed">
                Serving Bromley, Beckenham,<br />
                Penge, West Wickham, Chislehurst
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-border pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-xs text-brand-steel/40">
            &copy; {new Date().getFullYear()} Thompson Electrical. All rights reserved.
          </p>
          <p className="font-body text-xs text-brand-steel/30">
            NICEIC Approved · Part P Registered
          </p>
        </div>
      </div>
    </footer>
  )
}
