'use client'

import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    try {
      const res = await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) setSubmitted(true)
    } catch {
      // fallback — open mailto as backup
      const params = new URLSearchParams({
        subject: `New Inquiry from ${data.get('name')}`,
        body: `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\n\nMessage:\n${data.get('message')}`,
      })
      window.location.href = `mailto:hello@matichdigital.co.ke?${params}`
    }
  }

  return (
    <section className="py-20 bg-white" id="contact">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Contact</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Ready to start your project?</h3>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-100">
            {submitted ? (
              <div className="text-center py-12">
                <span className="text-5xl block mb-4">✅</span>
                <h4 className="text-2xl font-bold text-navy mb-2">Message Sent!</h4>
                <p className="text-gray-500">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-2">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                    placeholder="+254 7XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Project Type</label>
                  <select
                    name="project-type"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                  >
                    <option value="">Select...</option>
                    <option value="website">Business Website</option>
                    <option value="system">Web System</option>
                    <option value="mobile">Mobile App</option>
                    <option value="ecommerce">E-commerce / Real Estate</option>
                    <option value="maintenance">Maintenance & SEO</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gradient-gold text-navy font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all shadow-lg"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl">
                    💬
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp - Fastest Reply</p>
                    <a
                      href="https://wa.me/254715664423?text=Hi%20MatichDigital!%20I%20want%20a%20website"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy font-bold text-lg hover:text-gold transition-colors"
                    >
                      +254 715 664 423
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white text-xl">
                    ✉️
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a
                      href="mailto:hello@matichdigital.co.ke"
                      className="text-navy font-bold text-lg hover:text-gold transition-colors"
                    >
                      hello@matichdigital.co.ke
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-navy text-xl">
                    📍
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-navy font-bold text-lg">Nairobi, Kenya | We travel countrywide</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy rounded-2xl p-8 text-center shadow-lg">
              <p className="text-white font-bold text-lg mb-3">Prefer a quick call?</p>
              <p className="text-gray-400 text-sm mb-5">
                Book a free 15-minute consultation. No commitment, just a chat about your project.
              </p>
              <a
                href="https://calendly.com/matichsfamily/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block gradient-gold text-navy font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all shadow-lg"
              >
                Book Free 15min Call
              </a>
            </div>

            <p className="text-gray-500 italic text-center">
              💡 Ask about <span className="text-gold font-semibold">&ldquo;Lipa Mdogo Mdogo&rdquo;</span> for small businesses
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
