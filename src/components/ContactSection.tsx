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

const inputClass =
  'w-full bg-brand-black border border-brand-border hover:border-brand-steel focus:border-brand-copper outline-none px-4 py-3 font-body text-base text-brand-paper transition-colors duration-[150ms] placeholder-brand-steel/40'

export function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { service: 'other' } })

  const onSubmit = async (data: FormData) => {
    // In production this would post to an API route
    console.log('Form submission:', data)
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
              className="font-body text-label uppercase tracking-widest text-brand-copper mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3 }}
            >
              Get in touch
            </motion.p>
            <motion.h2
              className="font-display font-bold text-display-lg uppercase text-brand-paper mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              data-testid="contact-headline"
            >
              Talk to us.
            </motion.h2>

            <motion.a
              href="tel:02084603312"
              className="block font-display font-bold text-display-xl text-brand-copper hover:text-[#D68B50] transition-colors duration-[150ms] mb-4 leading-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              data-testid="contact-phone"
            >
              020 8460 3312
            </motion.a>

            <motion.a
              href="mailto:info@thompsonelectrical.co.uk"
              className="font-body text-lg text-brand-steel hover:text-brand-paper transition-colors duration-[150ms]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              data-testid="contact-email"
            >
              info@thompsonelectrical.co.uk
            </motion.a>

            <motion.div
              className="mt-12 pt-8 border-t border-brand-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <p className="font-body text-sm text-brand-steel leading-relaxed">
                NICEIC Approved Contractor
              </p>
              <p className="font-body text-sm text-brand-steel leading-relaxed">
                Serving Bromley, Beckenham, Penge, West Wickham, Chislehurst
              </p>
            </motion.div>
          </div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
            data-testid="contact-form"
          >
            {isSubmitSuccessful && (
              <div className="bg-brand-copper/10 border border-brand-copper text-brand-copper font-body text-sm px-4 py-3">
                Message sent. We&apos;ll be in touch shortly.
              </div>
            )}

            {/* Name */}
            <div>
              <label className="block font-body text-label uppercase tracking-widest text-brand-steel mb-2">
                Name
              </label>
              <input
                {...register('name')}
                placeholder="Your name"
                className={inputClass}
                data-testid="form-name"
              />
              {errors.name && (
                <p className="mt-1 font-body text-sm text-red-400">{errors.name.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block font-body text-label uppercase tracking-widest text-brand-steel mb-2">
                Phone
              </label>
              <input
                {...register('phone')}
                type="tel"
                placeholder="Your phone number"
                className={inputClass}
                data-testid="form-phone"
              />
              {errors.phone && (
                <p className="mt-1 font-body text-sm text-red-400">{errors.phone.message}</p>
              )}
            </div>

            {/* Service dropdown */}
            <div>
              <label className="block font-body text-label uppercase tracking-widest text-brand-steel mb-2">
                Service
              </label>
              <select
                {...register('service')}
                className={inputClass}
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
              <label className="block font-body text-label uppercase tracking-widest text-brand-steel mb-2">
                Message (optional)
              </label>
              <textarea
                {...register('message')}
                rows={4}
                placeholder="Describe your project or issue..."
                className={`${inputClass} resize-none`}
                data-testid="form-message"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-brand-copper hover:bg-[#D68B50] disabled:opacity-50 text-brand-black font-display font-bold text-display-md uppercase tracking-wide px-8 py-4 transition-colors duration-[150ms] mt-2"
              data-testid="form-submit"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
