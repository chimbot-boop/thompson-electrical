'use client'

import { motion } from 'motion/react'

interface ServicePageHeroProps {
  eyebrow: string
  eyebrowColour?: 'copper' | 'electric'
  headline: string
  intro?: string
}

export function ServicePageHero({
  eyebrow,
  eyebrowColour = 'copper',
  headline,
  intro,
}: ServicePageHeroProps) {
  const eyebrowClass =
    eyebrowColour === 'electric'
      ? 'text-[#0EA5E9]'
      : 'text-brand-copper'

  return (
    <section
      className="pt-32 pb-16 bg-brand-black border-b border-brand-border relative overflow-hidden"
      data-testid="service-page-hero"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-surface/20 to-transparent pointer-events-none" />
      {/* Copper/electric accent line — top */}
      <div
        className={`absolute top-0 left-0 w-32 h-0.5 ${eyebrowColour === 'electric' ? 'bg-[#0EA5E9]' : 'bg-brand-copper'}`}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.p
          className={`font-body text-label uppercase tracking-widest mb-4 ${eyebrowClass}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
          data-testid="service-hero-eyebrow"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="font-display font-bold text-display-xl uppercase text-brand-paper max-w-4xl mb-6 leading-[0.95]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.2 }}
          data-testid="service-hero-headline"
        >
          {headline}
        </motion.h1>
        {intro && (
          <motion.p
            className="font-body text-lg text-brand-steel max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.3 }}
            data-testid="service-hero-intro"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  )
}
