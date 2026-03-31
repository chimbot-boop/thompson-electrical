'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '/services/domestic-rewiring' },
  { label: 'EV Chargers', href: '/services/ev-chargers' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/contact' },
]

export function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-brand-black/95 backdrop-blur-sm border-b border-brand-border"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="font-display font-bold text-xl uppercase tracking-widest text-brand-paper hover:text-brand-copper transition-colors duration-[150ms]"
          data-testid="nav-logo"
        >
          Thompson <span className="text-brand-copper">Electrical</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" data-testid="nav-desktop">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-sm text-brand-steel hover:text-brand-paper transition-colors duration-[150ms] uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:02084603312"
          className="hidden md:block bg-brand-copper hover:bg-[#D68B50] text-brand-black font-display font-bold text-sm uppercase tracking-wide px-5 py-2.5 transition-colors duration-[150ms]"
          data-testid="nav-cta"
        >
          020 8460 3312
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-brand-paper"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden bg-brand-surface border-t border-brand-border px-6 py-6 flex flex-col gap-4"
          data-testid="nav-mobile-menu"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-base text-brand-steel hover:text-brand-paper transition-colors duration-[150ms] uppercase tracking-wide py-2 border-b border-brand-border"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:02084603312"
            className="mt-2 bg-brand-copper hover:bg-[#D68B50] text-brand-black font-display font-bold text-base uppercase tracking-wide px-5 py-3 text-center transition-colors duration-[150ms]"
            data-testid="nav-mobile-cta"
          >
            020 8460 3312
          </a>
        </div>
      )}
    </header>
  )
}
