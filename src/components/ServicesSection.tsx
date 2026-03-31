'use client'

import { motion } from 'motion/react'

const services = [
  {
    title: 'Domestic Rewiring',
    description:
      'Full rewires for older properties, extensions, and loft conversions. We replace aluminium wiring, upgrade to current regulations, and leave the job neat.',
    href: '/services/domestic-rewiring',
  },
  {
    title: 'Consumer Units',
    description:
      'Consumer unit replacement is the most common electrical job we do. We fit metal-clad units with RCBOs, certificated to Part P and signed off with the local authority.',
    href: '/services/consumer-units',
  },
  {
    title: 'EV Charger Installation',
    description:
      'We assess your supply capacity, specify the right charger for your vehicle and property, and install with no exposed trunking where it can be avoided.',
    href: '/services/ev-chargers',
  },
  {
    title: 'Emergency Callouts',
    description:
      'Lost power to part of the house, tripping breakers, an unsafe installation — we respond to emergency callouts across Bromley and the surrounding area.',
    href: '/services/emergency',
  },
]

export function ServicesSection() {
  return (
    <section className="py-section bg-brand-black" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          className="font-body text-label uppercase tracking-widest text-brand-copper mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          What we do
        </motion.p>
        <motion.h2
          className="font-display font-bold text-display-lg uppercase text-brand-paper mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
        >
          Services
        </motion.h2>

        {/* Grid — sharp borders, no radius */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-brand-border">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group relative bg-brand-surface border-r border-b border-brand-border last:border-r-0 sm:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r lg:[&:nth-child(4)]:border-r-0 sm:[&:nth-child(3)]:border-b-0 sm:[&:nth-child(4)]:border-b-0 lg:[&:nth-child(1)]:border-b-0 lg:[&:nth-child(2)]:border-b-0 lg:[&:nth-child(3)]:border-b-0 lg:[&:nth-child(4)]:border-b-0 p-8 flex flex-col gap-4 hover:bg-brand-black transition-colors duration-[150ms] cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, ease: 'easeOut', delay: i * 0.1 }}
              data-testid={`service-card-${i}`}
            >
              {/* Top copper accent bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand-copper opacity-0 group-hover:opacity-100 transition-opacity duration-[150ms]" />

              <h3 className="font-display font-semibold text-display-md uppercase text-brand-copper">
                {service.title}
              </h3>
              <p className="font-body text-base text-brand-steel flex-1 leading-relaxed">
                {service.description}
              </p>
              <a
                href={service.href}
                className="font-body text-sm text-brand-paper/50 hover:text-brand-copper transition-colors duration-[150ms] mt-auto"
                data-testid={`service-link-${i}`}
              >
                Find out more →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
