"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function EVChargerSection() {
  return (
    <section className="py-section bg-brand-surface border-y border-brand-border relative overflow-hidden" data-testid="ev-section">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-electric/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-brand-electric/3 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              className="font-body text-label uppercase tracking-widest text-brand-electric mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.3 }}
              data-testid="ev-eyebrow"
            >
              EV Charging
            </motion.p>
            <motion.h2
              className="font-display font-bold text-display-lg uppercase text-brand-paper mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.3, delay: 0.1 }}
              data-testid="ev-heading"
            >
              We install EV chargers.
            </motion.h2>
            <motion.p
              className="font-body text-body-lg text-brand-paper/80 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              We match the charger to your supply capacity and vehicle, not the other way round. We keep cable runs internal where possible, work to IET Code of Practice for EV charging, and leave an installation that looks right on your property.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <Link
                href="/services/ev-chargers"
                className="inline-block border border-brand-electric text-brand-electric hover:bg-brand-electric hover:text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms]"
                data-testid="ev-cta"
              >
                EV charger installation
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="relative h-80 lg:h-96 overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            data-testid="ev-image"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#061824] via-[#0a1f2e] to-[#0F1010]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-electric/10 rounded-full blur-2xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-36 border-2 border-brand-electric/40 relative">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-2 bg-brand-electric/30" />
                <div className="absolute top-8 left-3 right-3 h-12 border border-brand-electric/20" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-8 bg-brand-electric/50" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-brand-electric/60 rounded-full" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-electric animate-pulse" />
              <span className="font-body text-label uppercase tracking-widest text-brand-electric/60">Ready to charge</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
