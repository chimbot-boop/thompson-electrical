'use client'

import { motion } from 'motion/react'

const facts = [
  {
    label: 'NICEIC Approved',
    body: 'Every installation is certificated. Electrical work is Part P-notified to your local authority as required. You receive the correct paperwork.',
  },
  {
    label: 'Established 2008',
    body: 'Nearly 20 years of domestic electrical work in Bromley and surrounding suburbs. The business has grown by word of mouth, not comparison sites.',
  },
  {
    label: 'Based in Bromley',
    body: 'We cover Bromley, Beckenham, Penge, West Wickham, Chislehurst, and surrounding areas. When you call, we know the area.',
  },
]

export function WhyThompsonSection() {
  return (
    <section
      className="py-section bg-brand-black"
      id="about"
      data-testid="why-section"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.h2
          className="font-display font-bold text-display-lg uppercase text-brand-paper mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          data-testid="why-headline"
        >
          Why Thompson?
        </motion.h2>

        <div className="flex flex-col gap-0 divide-y divide-brand-border">
          {facts.map((fact, i) => (
            <motion.div
              key={fact.label}
              className="py-8 grid sm:grid-cols-3 gap-4 items-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, ease: 'easeOut', delay: i * 0.1 }}
              data-testid={`why-fact-${i}`}
            >
              <h3 className="font-display font-semibold text-display-md uppercase text-brand-copper">
                {fact.label}
              </h3>
              <p className="font-body text-base text-brand-steel sm:col-span-2 leading-relaxed">
                {fact.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
