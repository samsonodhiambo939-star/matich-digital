const reasons = [
  {
    icon: "💎",
    title: "We Deliver First",
    desc: "No deposit. No risk. You see the work before paying",
  },
  {
    icon: "📱",
    title: "Lipa Mdogo Mdogo",
    desc: "Spread payments for 3-6 months. Perfect for small businesses",
  },
  {
    icon: "🚗",
    title: "We Travel To You",
    desc: "From Nairobi to Kisumu, Mombasa, Eldoret. We meet, we plan, we build",
  },
  {
    icon: "🌍",
    title: "Worldwide Service",
    desc: "Kenya clients get in-person meetings. International clients get Zoom + fast delivery",
  },
  {
    icon: "🛡️",
    title: "Full Support",
    desc: "Free 1 month support after launch. Then affordable maintenance",
  },
]

export default function WhyMe() {
  return (
    <section className="py-20 bg-navy" id="why-me">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Why MatichDigital?</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Why 20+ Businesses Choose Matich Digital
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <span className="text-4xl block mb-4">{item.icon}</span>
              <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
