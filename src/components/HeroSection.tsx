'use client'

import { motion } from 'motion/react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-end bg-brand-black overflow-hidden">
      {/* Background: layered copper/dark gradient treatment — precise, material */}
      <div className="absolute inset-0">
        {/* Base dark layer */}
        <div className="absolute inset-0 bg-brand-black" />
        {/* Copper radial glow — top right, suggesting warm light on metal */}
        <div className="absolute top-0 right-0 w-3/4 h-full bg-gradient-to-bl from-[#C87941]/20 via-[#C87941]/5 to-transparent" />
        {/* Dark conduit texture suggestion */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_80px,rgba(200,121,65,0.02)_80px,rgba(200,121,65,0.02)_81px)]" />
        {/* Bottom gradient — strong from bottom for readability */}
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-brand-black via-brand-black/90 to-transparent" />
        {/* Left side — content area stays dark */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/70 to-transparent" />
      </div>

      {/* Asymmetric decorative element — offset copper bar, top right */}
      <div className="absolute top-0 right-0 w-px h-full bg-brand-copper/20" />
      <div className="absolute top-24 right-16 w-32 h-px bg-brand-copper/40" />
      <div className="absolute top-24 right-16 w-px h-32 bg-brand-copper/40" />

      {/* Floating credential tag — unexpected element, top left offset */}
      <div className="absolute top-28 left-6 lg:left-12 hidden lg:flex items-center gap-3 border border-brand-border bg-brand-surface/80 backdrop-blur-sm px-4 py-2">
        <div className="w-2 h-2 bg-brand-copper rounded-full" />
        <span className="font-body text-xs uppercase tracking-widest text-brand-steel">NICEIC Approved Contractor</span>
      </div>

      {/* Content — bottom-left aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28 w-full pt-32 lg:pt-0">
        <div className="max-w-3xl">
          <motion.p
            className="font-body text-xs uppercase tracking-widest text-brand-copper mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
            data-testid="hero-eyebrow"
          >
            Est. 2008 · Bromley, Kent · 4 Qualified Electricians
          </motion.p>

          <motion.h1
            className="font-display font-bold text-[clamp(3rem,7vw,5.5rem)] leading-[0.92] uppercase tracking-tight text-brand-paper mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.2 }}
            data-testid="hero-headline"
          >
            Thompson<br />
            <span className="text-brand-copper">Electrical.</span><br />
            <span className="text-brand-paper/70 text-[clamp(1.75rem,4vw,3rem)] font-semibold">Bromley&apos;s specialist<br />electricians.</span>
          </motion.h1>

          <motion.p
            className="font-body text-lg text-brand-paper/75 max-w-lg mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.3 }}
            data-testid="hero-subtext"
          >
            Domestic rewiring. Consumer units.<br />
            EV charger installation. Emergency callouts.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.4 }}
          >
            <a
              href="/contact"
              className="bg-brand-copper hover:bg-brand-copper-hover text-brand-black font-display font-bold text-xl uppercase tracking-wide px-8 py-4 transition-colors duration-150 text-center"
              data-testid="hero-cta-quote"
            >
              Get a quote
            </a>
            <a
              href="tel:02084603312"
              className="border border-brand-copper text-brand-copper hover:bg-brand-copper hover:text-brand-black font-display font-bold text-xl uppercase tracking-wide px-8 py-4 transition-colors duration-150 text-center"
              data-testid="hero-cta-call"
            >
              Call 020 8460 3312
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-brand-border" />
    </section>
  )
}
