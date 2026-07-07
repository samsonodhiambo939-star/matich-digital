import Link from 'next/link'

const projects = [
  {
    title: "Fabinteriors.co.ke",
    desc: "Full brand website with gallery, WhatsApp integration, and SEO for an interior design company.",
    logo: "/logo-fabinteriors.webp",
  },
  {
    title: "Apwoche Chama",
    desc: "Complete Chama management system with member dashboards, loans, and automated reports.",
    logo: "/logo-apwoche-chama.webp",
  },
  {
    title: "Wamby Creatives",
    desc: "Portfolio site for a creative agency built with Next.js and Tailwind CSS.",
  },
]

export default function PortfolioPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Recent Projects</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Work We&apos;re Proud Of</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-4">
                {project.logo ? (
                  <img src={project.logo} alt={project.title} className="w-14 h-14 rounded-xl object-cover border border-gray-200" />
                ) : (
                  <div className="w-14 h-14 bg-navy rounded-xl flex items-center justify-center text-2xl">🎨</div>
                )}
                <h4 className="text-lg font-bold text-navy">{project.title}</h4>
              </div>
              <p className="text-gray-500 text-sm">{project.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/portfolio"
            className="gradient-gold text-navy font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all shadow-lg inline-block"
          >
            See Full Portfolio 👉
          </Link>
        </div>
      </div>
    </section>
  )
}
