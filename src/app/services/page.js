const services = [
  {
    icon: "🌐",
    title: "Business Websites",
    price: "From KES 10,000",
    image: "/service-websites.webp",
    desc: "Professional websites for businesses, NGOs, churches, schools. Mobile friendly, SEO optimized, WhatsApp integration, 7-14 day delivery.",
  },
  {
    icon: "⚙️",
    title: "Web Systems",
    price: "From KES 20,000",
    image: "/service-systems.webp",
    desc: "Custom systems: School Management, Hospital, Inventory, HR, POS. Secure login, reports, data backup.",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    price: "From KES 40,000",
    image: "/service-mobile.webp",
    desc: "Android & iOS apps for your business. Customer app, delivery app, booking app. Push notifications included.",
  },
  {
    icon: "🛒",
    title: "E-commerce & Real Estate",
    price: "Custom Quote",
    image: "/service-ecommerce.webp",
    desc: "Online stores to sell products with M-Pesa. Property websites to list houses, plots, land. Admin dashboard included.",
  },
  {
    icon: "🔧",
    title: "Maintenance & SEO",
    price: "From KES 5,000/mo",
    image: "/service-maintenance.webp",
    desc: "Keep your site Fast, Secure, and on Google Page 1. Monthly updates, backups, speed optimization, SEO reports.",
  },
]

export const metadata = {
  title: "Services",
  description: "Professional web development services in Kenya — business websites from KES 10,000, web systems from KES 20,000, mobile apps from KES 40,000. No deposit required.",
  openGraph: { title: "Services | MatichDigital", description: "Web development services in Nairobi, Kenya. Websites, systems, apps." },
}

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-4">All Services</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            From websites to mobile apps — we build digital solutions that grow your business.
          </p>
        </div>

        <div className="space-y-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-100 flex flex-col sm:flex-row gap-8 items-start"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/20 shadow-md flex-shrink-0">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-2xl font-bold text-navy">{service.title}</h2>
                    <p className="text-gold font-semibold text-sm mt-1">{service.price}</p>
                  </div>
                  <a
                    href={`https://wa.me/254715664423?text=Hi%20MatichDigital!%20I%27m%20interested%20in%20${encodeURIComponent(service.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gradient-gold text-navy font-bold px-6 py-3 rounded-lg text-sm hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    {service.title === "E-commerce & Real Estate" ? "Get Quote" : service.title === "Maintenance & SEO" ? "Start This Month" : "Get This"}
                  </a>
                </div>
                <p className="text-gray-500 mt-4">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
