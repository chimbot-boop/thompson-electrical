'use client'

import { motion } from 'motion/react'

const items = [
  'NICEIC Approved',
  'Est. 2008',
  '4 Qualified Electricians',
  'Emergency Callouts',
]

export function TrustStrip() {
  return (
    <section
      className="bg-brand-surface border-y border-brand-border"
      data-testid="trust-strip"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-0 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4 }}
        >
          {items.map((item, i) => (
            <div key={item} className="flex items-center" data-testid={`trust-item-${i}`}>
              <span className="font-body text-[0.7rem] uppercase tracking-widest text-brand-paper/70 px-6 py-2 text-center">
                {item}
              </span>
              {i < items.length - 1 && (
                <span className="hidden sm:block w-px h-4 bg-brand-copper/40" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
