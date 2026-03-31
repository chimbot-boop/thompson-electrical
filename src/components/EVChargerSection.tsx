'use client'

import { motion } from 'motion/react'

export function EVChargerSection() {
  return (
    <section
      className="py-section bg-brand-surface border-y border-brand-border relative overflow-hidden"
      data-testid="ev-section"
    >
      {/* Electric arc background — subtle blue glow, top-right */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0EA5E9]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#0EA5E9]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.p
              className="font-body text-label uppercase tracking-widest text-[#0EA5E9] mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3 }}
              data-testid="ev-eyebrow"
            >
              EV Charging
            </motion.p>
            <motion.h2
              className="font-display font-bold text-display-lg uppercase text-brand-paper mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              data-testid="ev-headline"
            >
              We install EV chargers.
            </motion.h2>
            <motion.p
              className="font-body text-lg text-brand-paper/80 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              data-testid="ev-body"
            >
              We match the charger to your supply capacity and vehicle, not the other way round.
              We keep cable runs internal where possible, work to IET Code of Practice for EV
              charging, and leave an installation that looks right on your property.
            </motion.p>
            <motion.a
              href="/services/ev-chargers"
              className="inline-block border border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              data-testid="ev-cta"
            >
              EV charger installation
            </motion.a>
          </div>

          {/* Visual panel — styled without image */}
          <motion.div
            className="relative h-80 lg:h-96 bg-brand-black border border-brand-border overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
            data-testid="ev-visual"
          >
            {/* Circuit-like diagonal lines — abstract EV charge visual */}
            <div className="absolute inset-0">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    -45deg,
                    #0EA5E9 0px,
                    #0EA5E9 1px,
                    transparent 1px,
                    transparent 30px
                  )`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-brand-black/80 to-[#0EA5E9]/10" />
            </div>

            {/* Central charge icon-like element */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 border-2 border-[#0EA5E9]/40 mx-auto mb-6 flex items-center justify-center">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-[#0EA5E9]">
                    <path d="M22 4L12 22h10l-4 14 16-20H24L22 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
                <p className="font-display font-bold text-display-lg text-[#0EA5E9]/60 uppercase tracking-widest">
                  EV Ready
                </p>
                <p className="font-body text-label uppercase tracking-widest text-brand-steel/50 mt-2">
                  IET Code of Practice Compliant
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
