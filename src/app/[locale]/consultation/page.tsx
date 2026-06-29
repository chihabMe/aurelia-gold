'use client'

import { useState, useTransition } from 'react'
import { submitConsultation } from '@/actions/consultation'

export default function ConsultationPage() {
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<{ success?: boolean; error?: string } | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    setStatus(null)
    startTransition(async () => {
      const result = await submitConsultation(formData)
      setStatus(result)
    })
  }

  return (
    <main>
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <p className="font-section-title text-section-title text-primary uppercase tracking-widest mb-4">BESPOKE SERVICE</p>
            <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface mb-6 leading-tight">
              Custom Consultation
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 leading-relaxed">
              Every exceptional piece begins with a conversation. Share your vision with our master craftspeople, and together we will create a work of gold that is entirely your own.
            </p>
            <div className="space-y-6">
              {[
                { icon: 'calendar_month', title: 'Private Appointment', desc: 'Schedule a one-on-one session with a senior designer.' },
                { icon: 'design_services', title: 'Design Sketches', desc: 'Receive hand-drawn design concepts within 48 hours.' },
                { icon: 'verified', title: 'Certified Quality', desc: 'Every custom piece comes with a full certificate of authenticity.' },
              ].map(item => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 bg-surface-container-low rounded-sm flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[20px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-body-md font-semibold text-on-surface">{item.title}</p>
                    <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-surface-container-low p-8 rounded-sm">
            <h2 className="font-headline-md text-[24px] text-on-surface mb-6">Request a Consultation</h2>

            {status?.success ? (
              <div className="text-center py-10">
                <span className="material-symbols-outlined text-[48px] text-primary block mb-4">check_circle</span>
                <p className="font-headline-md text-[24px] text-on-surface mb-2">Request Received</p>
                <p className="font-body-md text-body-md text-on-surface-variant">Our design team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Name *</label>
                    <input
                      name="name"
                      required
                      type="text"
                      placeholder="Your full name"
                      className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Email *</label>
                    <input
                      name="email"
                      required
                      type="email"
                      placeholder="your@email.com"
                      className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Subject *</label>
                  <select
                    name="subject"
                    required
                    className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Select a service</option>
                    <option>Bespoke Jewelry Design</option>
                    <option>Wedding Collection</option>
                    <option>Gold Investment Advisory</option>
                    <option>Jewelry Valuation</option>
                    <option>Custom Engraving</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Budget (Optional)</label>
                  <select
                    name="budget"
                    className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Prefer not to say</option>
                    <option>Under $2,000</option>
                    <option>$2,000 – $10,000</option>
                    <option>$10,000 – $50,000</option>
                    <option>Above $50,000</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Your Vision *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe your dream piece, occasion, or any inspiration you have..."
                    className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                {status?.error && (
                  <p className="text-error font-body-md text-body-md flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">error</span>
                    {status.error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-primary text-on-primary py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity disabled:opacity-50 rounded-sm"
                >
                  {isPending ? 'Submitting...' : 'Submit Consultation Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}