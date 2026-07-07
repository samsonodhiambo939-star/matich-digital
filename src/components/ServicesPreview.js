import Link from 'next/link'

const previews = [
  {
    icon: "🌐",
    title: "Business Websites",
    price: "From KES 10,000",
    desc: "Fast, mobile-friendly websites that bring you customers.",
    image: "/service-websites.webp",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    price: "From KES 40,000",
    desc: "Android & iOS apps to serve your customers better.",
    image: "/service-mobile.webp",
  },
  {
    icon: "🛒",
    title: "E-commerce & Real Estate",
    price: "Custom Quote",
    desc: "Sell products online and list properties with M-Pesa.",
    image: "/service-ecommerce.webp",
  },
]

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">What We Build</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Our Most Popular Services</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {previews.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden border-2 border-gold/20 shadow-md">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-navy mb-2 text-center">{item.title}</h4>
              <p className="text-gold font-semibold text-sm mb-3 text-center">{item.price}</p>
              <p className="text-gray-500 text-center mb-6">{item.desc}</p>
              <div className="text-center">
                <Link href="/services" className="text-gold font-semibold text-sm hover:underline">
                  See More 👉
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="gradient-gold text-navy font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all shadow-lg inline-block"
          >
            View All 5 Services 👉
          </Link>
        </div>
      </div>
    </section>
  )
}
