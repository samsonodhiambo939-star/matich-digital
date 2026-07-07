'use client'

import { useState, useEffect, useRef } from 'react'

const stats = [
  { label: "Projects Delivered", value: 15, suffix: "+", emoji: "✅" },
  { label: "Happy Clients", value: 12, suffix: "+", emoji: "😊" },
  { label: "Cities Covered", value: 8, suffix: "", emoji: "📍" },
  { label: "Months Support", value: 12, suffix: "+", emoji: "🛡️" },
]

function AnimatedNumber({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          let start = 0
          const duration = 1500
          const step = Math.ceil(target / (duration / 30))
          const interval = setInterval(() => {
            start += step
            if (start >= target) {
              setCount(target)
              clearInterval(interval)
            } else {
              setCount(start)
            }
          }, 30)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="text-4xl font-black text-navy">
      {count}{suffix}
    </span>
  )
}

export default function Counter() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <span className="text-3xl mb-3 block">{stat.emoji}</span>
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
