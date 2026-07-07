'use client'

import { useState, useEffect } from 'react'

const steps = [
  {
    number: "01",
    title: "Discovery",
    desc: "We listen to your vision, understand your business, and define project goals. No guesswork.",
    color: "text-navy",
    bg: "bg-navy/5",
  },
  {
    number: "02",
    title: "Design",
    desc: "We craft wireframes and high-fidelity mockups that look great and convert visitors into customers.",
    color: "text-gold-dark",
    bg: "bg-gold/5",
  },
  {
    number: "03",
    title: "Build",
    desc: "We develop your website or system using modern tech, testing every feature along the way.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    number: "04",
    title: "Launch",
    desc: "We deploy, set up hosting, and provide full support. You get a working product, no stress.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
]

export default function Process() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % steps.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const step = steps[current]

  return (
    <section className="py-20 bg-gray-50 overflow-hidden" id="process">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">How We Work</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">From Idea to Launch</h3>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            A proven 4-step process that delivers results, on time and on budget.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className={`${step.bg} rounded-2xl p-8 sm:p-10 border border-gray-100 shadow-lg transition-all duration-500`}>
            <div className="flex items-center justify-between mb-4">
              <span className={`text-5xl font-black ${step.color}`}>{step.number}</span>
              <div className="flex gap-2">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === current ? 'bg-gold w-6' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
            <h4 className="text-2xl font-bold text-navy mb-3">{step.title}</h4>
            <p className="text-gray-500">{step.desc}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
