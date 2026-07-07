'use client'

import { useState } from 'react'

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "A standard business website takes 5-10 days. Web systems and mobile apps take 2-6 weeks depending on complexity. We'll give you a clear timeline upfront.",
  },
  {
    q: "Do I need to pay a deposit?",
    a: "No. We deliver first — you only pay when you're happy with the work. That's our guarantee.",
  },
  {
    q: "What if I don't like the design?",
    a: "We revise until you're satisfied. Our process includes design reviews at every stage so there are no surprises.",
  },
  {
    q: "Can I pay in installments?",
    a: "Yes! Lipa Mdogo Mdogo allows you to spread payments over 3-6 months. Perfect for small businesses and startups.",
  },
  {
    q: "Do you offer hosting and maintenance?",
    a: "Absolutely. We handle Cloudflare hosting, domain setup, SSL certificates, and ongoing maintenance from KES 5,000/month.",
  },
  {
    q: "What if I need changes after launch?",
    a: "We include 1 month of free support after launch. After that, our affordable maintenance plan keeps your site updated.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">FAQ</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl overflow-hidden hover:border-gold/30 transition-colors"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-navy">{faq.q}</span>
                <span className={`text-gold text-xl transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-96 px-6 py-4' : 'max-h-0'
                }`}
              >
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
