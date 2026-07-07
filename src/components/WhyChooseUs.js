import Link from 'next/link'

const reasons = [
  { icon: "⚡", title: "Fast", desc: "Delivery in 7-14 Days" },
  { icon: "📱", title: "Mobile", desc: "Works on All Phones" },
  { icon: "🔒", title: "Secure", desc: "SSL + Daily Backups" },
  { icon: "📈", title: "SEO", desc: "Google Page 1 Ready" },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Why Us</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Why 50+ Clients Trust Matich Digital</h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {reasons.map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-20 h-20 bg-navy rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-navy mb-1">{item.title}</h4>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/about"
            className="text-gold font-semibold hover:underline"
          >
            See Our Full Process 👉
          </Link>
        </div>
      </div>
    </section>
  )
}
