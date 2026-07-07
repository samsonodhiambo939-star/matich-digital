const services = [
  {
    icon: "🌐",
    title: "Business Websites",
    price: "From KES 10,000",
    description: "Fast, SEO websites for companies, schools, hotels, NGOs. Includes WhatsApp, Google Maps, and Contact forms.",
    image: "/service-websites.webp",
  },
  {
    icon: "⚙️",
    title: "Web Systems",
    price: "From KES 20,000",
    description: "POS Systems, Chama Management, School Systems, Inventory, Ticketing. Cloud-based, works on phone + PC.",
    image: "/service-systems.webp",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    price: "From KES 40,000",
    description: "Android/iOS apps for your business. Connect to your website or system.",
    image: "/service-mobile.webp",
  },
  {
    icon: "🛒",
    title: "E-commerce & Real Estate",
    price: "Custom Quote",
    description: "Sell products online or list properties like plots and houses.",
    image: "/service-ecommerce.webp",
  },
  {
    icon: "🔧",
    title: "Maintenance & SEO",
    price: "From KES 2,000/mo",
    description: "Free maintenance for 1 full year. We keep your site fast, secure, and on Google.",
    image: "/service-maintenance.webp",
  },
]

export default function Services() {
  return (
    <section className="py-20 bg-gray-50" id="services">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Services</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">What We Build For You</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden border-2 border-gold/20 shadow-md">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-navy mb-2">{service.title}</h4>
              <p className="text-gold font-semibold text-sm mb-3">{service.price}</p>
              <p className="text-gray-500">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
