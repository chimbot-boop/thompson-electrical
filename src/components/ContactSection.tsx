'use client'

import { motion } from 'motion/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  service: z.enum(['domestic-rewiring', 'consumer-unit', 'ev-charger', 'emergency', 'other']),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: 'domestic-rewiring' },
  })

  const onSubmit = async (data: FormData) => {
    // Form submission handler — in production would POST to API
    console.log('Form submitted:', data)
    await new Promise((r) => setTimeout(r, 500))
    reset()
  }

  return (
    <section
      className="py-section bg-brand-surface border-t border-brand-border"
      id="contact"
      data-testid="contact-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact details */}
          <div>
            <motion.p
              className="font-body text-xs uppercase tracking-widest text-brand-copper mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3 }}
            >
              Get in touch
            </motion.p>
            <motion.h2
              className="font-display font-bold text-[clamp(2rem,4vw,3.5rem)] uppercase leading-tight text-brand-paper mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Talk to us.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <a
                href="tel:02084603312"
                className="block font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-brand-copper hover:text-brand-copper-hover transition-colors duration-150 mb-4 leading-tight"
                data-testid="contact-phone"
              >
                020 8460 3312
              </a>
              <a
                href="mailto:info@thompsonelectrical.co.uk"
                className="font-body text-lg text-brand-steel hover:text-brand-paper transition-colors duration-150"
                data-testid="contact-email"
              >
                info@thompsonelectrical.co.uk
              </a>
            </motion.div>

            <motion.div
              className="mt-12 pt-8 border-t border-brand-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <p className="font-body text-xs uppercase tracking-widest text-brand-steel mb-2">NICEIC Approved Contractor</p>
              <p className="font-body text-sm text-brand-steel/70 leading-relaxed">
                Serving Bromley, Beckenham, Penge,<br />West Wickham, Chislehurst
              </p>
            </motion.div>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            {isSubmitSuccessful ? (
              <div className="flex flex-col items-start justify-center h-full gap-4 py-12">
                <div className="w-12 h-12 border border-brand-copper flex items-center justify-center">
                  <span className="text-brand-copper text-xl">✓</span>
                </div>
                <h3 className="font-display font-bold text-2xl uppercase text-brand-paper">
                  Message sent.
                </h3>
                <p className="font-body text-sm text-brand-steel">
                  We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
                data-testid="contact-form"
              >
                {/* Name */}
                <div>
                  <label className="block font-body text-xs uppercase tracking-widest text-brand-steel mb-2">
                    Name
                  </label>
                  <input
                    {...register('name')}
                    className="w-full bg-brand-black border border-brand-border hover:border-brand-steel focus:border-brand-copper outline-none px-4 py-3 font-body text-base text-brand-paper transition-colors duration-150"
                    placeholder="Your name"
                    data-testid="form-name"
                  />
                  {errors.name && (
                    <p className="mt-1 font-body text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-body text-xs uppercase tracking-widest text-brand-steel mb-2">
                    Phone
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full bg-brand-black border border-brand-border hover:border-brand-steel focus:border-brand-copper outline-none px-4 py-3 font-body text-base text-brand-paper transition-colors duration-150"
                    placeholder="Your phone number"
                    data-testid="form-phone"
                  />
                  {errors.phone && (
                    <p className="mt-1 font-body text-xs text-red-400">{errors.phone.message}</p>
                  )}
                </div>

                {/* Service */}
                <div>
                  <label className="block font-body text-xs uppercase tracking-widest text-brand-steel mb-2">
                    Service
                  </label>
                  <select
                    {...register('service')}
                    className="w-full bg-brand-black border border-brand-border hover:border-brand-steel focus:border-brand-copper outline-none px-4 py-3 font-body text-base text-brand-paper transition-colors duration-150 appearance-none cursor-pointer"
                    data-testid="form-service"
                  >
                    <option value="domestic-rewiring">Domestic Rewiring</option>
                    <option value="consumer-unit">Consumer Unit Replacement</option>
                    <option value="ev-charger">EV Charger Installation</option>
                    <option value="emergency">Emergency Callout</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-body text-xs uppercase tracking-widest text-brand-steel mb-2">
                    Message (optional)
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full bg-brand-black border border-brand-border hover:border-brand-steel focus:border-brand-copper outline-none px-4 py-3 font-body text-base text-brand-paper transition-colors duration-150 resize-none"
                    placeholder="Describe your project or query"
                    data-testid="form-message"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand-copper hover:bg-brand-copper-hover disabled:opacity-60 text-brand-black font-display font-bold text-xl uppercase tracking-wide px-8 py-4 transition-colors duration-150 mt-1"
                  data-testid="form-submit"
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
