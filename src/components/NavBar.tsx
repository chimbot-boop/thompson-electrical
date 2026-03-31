'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'EV Chargers', href: '/services/ev-chargers' },
  { label: 'About', href: '/#why-thompson' },
  { label: 'Contact', href: '/contact' },
]

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-black/95 backdrop-blur-sm border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-display font-bold text-xl uppercase tracking-widest text-brand-paper">
          Thompson <span className="text-brand-copper">Electrical</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-sm text-brand-steel hover:text-brand-paper transition-colors duration-150"
              data-testid={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:02084603312"
          className="hidden md:block bg-brand-copper hover:bg-brand-copper-hover text-brand-black font-display font-bold text-sm uppercase tracking-wide px-5 py-2.5 transition-colors duration-150"
          data-testid="nav-phone-cta"
        >
          020 8460 3312
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-brand-paper"
          aria-label="Open menu"
          data-testid="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-brand-surface border-t border-brand-border px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-base text-brand-paper hover:text-brand-copper transition-colors duration-150"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:02084603312"
            className="mt-2 bg-brand-copper hover:bg-brand-copper-hover text-brand-black font-display font-bold text-base uppercase tracking-wide px-5 py-3 text-center transition-colors duration-150"
          >
            020 8460 3312
          </a>
        </div>
      )}
    </header>
  )
}
