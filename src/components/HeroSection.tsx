'use client'

import { motion } from 'motion/react'

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-end bg-brand-black overflow-hidden pt-16"
      data-testid="hero-section"
    >
      {/* Background: deep copper-dark gradient treatment (no external image needed) */}
      <div className="absolute inset-0">
        {/* Base dark surface */}
        <div className="absolute inset-0 bg-brand-black" />
        {/* Warm copper glow — bottom-right, evokes material warmth */}
        <div className="absolute bottom-0 right-0 w-[70%] h-[80%] bg-gradient-to-tl from-[#C87941]/20 via-[#8B5230]/10 to-transparent" />
        {/* Grid of fine lines — circuit board subtle texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(#C87941 1px, transparent 1px), linear-gradient(90deg, #C87941 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/50" />
        {/* Left dark gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-transparent" />
      </div>

      {/* Content — bottom-left */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-24 w-full">
        <motion.p
          className="font-body text-label uppercase tracking-widest text-brand-copper mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
          data-testid="hero-eyebrow"
        >
          NICEIC Approved · Est. 2008 · Bromley, Kent
        </motion.p>

        <motion.h1
          className="font-display font-bold text-display-xl uppercase text-brand-paper max-w-3xl mb-6 leading-[0.95]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.2 }}
          data-testid="hero-headline"
        >
          Thompson Electrical.<br />
          <span className="text-brand-copper">Bromley&apos;s specialist electricians.</span>
        </motion.h1>

        <motion.p
          className="font-body text-lg text-brand-paper/80 max-w-xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.3 }}
          data-testid="hero-body"
        >
          Domestic rewiring. Consumer units. EV charger installation.<br />
          Emergency callouts.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.4 }}
          data-testid="hero-ctas"
        >
          <a
            href="/contact"
            className="inline-block bg-brand-copper hover:bg-[#D68B50] text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms] text-center"
            data-testid="hero-cta-primary"
          >
            Get a quote
          </a>
          <a
            href="tel:02084603312"
            className="inline-block border border-brand-copper text-brand-copper hover:bg-brand-copper hover:text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms] text-center"
            data-testid="hero-cta-phone"
          >
            Call 020 8460 3312
          </a>
        </motion.div>

        {/* Floating stat — unexpected layout element */}
        <motion.div
          className="absolute bottom-24 right-6 lg:right-12 hidden lg:block border border-brand-border bg-brand-surface/80 backdrop-blur-sm px-6 py-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.6 }}
          data-testid="hero-stat"
        >
          <p className="font-display font-bold text-display-lg text-brand-copper leading-none">18</p>
          <p className="font-body text-label uppercase tracking-widest text-brand-steel mt-1">Years in Bromley</p>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.8 }}
      >
        <div className="w-px h-8 bg-brand-copper/40" />
        <p className="font-body text-label uppercase tracking-widest text-brand-steel/40">Scroll</p>
      </motion.div>
    </section>
  )
}
