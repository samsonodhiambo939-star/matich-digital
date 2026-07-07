const caseStudies = [
  {
    title: "Fabinteriors.co.ke",
    client: "Fabinteriors — Interior Design Company",
    problem: "Fabinteriors had no online presence. Potential clients couldn't find them, view their work, or get in touch easily. They were losing leads to competitors with professional websites.",
    solution: "We built a full brand website with a stunning project gallery, integrated WhatsApp chat, Google Maps location, and a contact form. Optimized for SEO and hosted on Cloudflare for speed.",
    result: "The site started getting client inquiries within the first week. Fabinteriors now has a professional online presence that showcases their work and converts visitors into leads.",
    metrics: ["First client inquiry within 7 days", "Ranked on Google page 1 for local keywords", "Zero downtime since launch"],
    link: "https://fabinteriors.co.ke",
    logo: "/logo-fabinteriors.webp",
  },
  {
    title: "Apwoche Chama",
    client: "Apwoche — Community Savings Group",
    problem: "The group managed contributions, loans, and member records manually using notebooks and spreadsheets. Tracking who paid what was error-prone and time-consuming.",
    solution: "We built a complete Chama management system with member dashboards, contribution tracking, loan management, automated reports, and role-based access — all accessible from phone or PC.",
    result: "The group went fully digital. Contribution tracking became automatic, reports generate in seconds, and members can check their balances anytime from their phones.",
    metrics: ["100% reduction in manual errors", "Reports generated in seconds vs hours", "Members access data from their phones"],
    link: "https://apwoche-chama-production.up.railway.app/login",
    logo: "/logo-apwoche-chama.webp",
  },
  {
    title: "Wamby Creatives",
    client: "Wamby Creatives — Creative Agency",
    problem: "A creative agency without a portfolio website couldn't effectively showcase their work to potential clients. They needed a site that reflected their creative brand.",
    solution: "We designed a visually rich portfolio site with project showcases, team profiles, and a contact section. Built with Next.js and Tailwind CSS for performance.",
    result: "The agency now has a world-class portfolio site that impresses clients and has directly led to new business inquiries.",
    metrics: ["New client inquiries from the site", "Modern, fast-loading portfolio", "Reflects their creative brand identity"],
    link: "https://wamby-creatives.pages.dev/",
  },
]

const completed = [
  {
    title: "Artgallery Interiors",
    type: "Portfolio Website",
    desc: "Modern gallery site to showcase interior designs and projects",
    tech: "Next.js, Tailwind, Cloudflare Pages",
    logo: "/logo-artgallery.webp",
    link: "https://artgallery-interiors.pages.dev/",
  },
  {
    title: "Apwoche",
    type: "Web System",
    desc: "Complete web application/system. User login, dashboard, data management",
    logo: "/logo-apwoche.webp",
    link: "https://apwoche.pages.dev/",
  },
  {
    title: "Star Search Tickets",
    type: "Ticketing System",
    desc: "Event ticketing and booking platform",
    logo: "/logo-star-search.webp",
    link: "https://star-search-tickets.pages.dev/",
  },
]

const ongoing = [
  {
    title: "Kilimani West Properties",
    type: "Real Estate Listings Website",
    desc: "Property listing platform with commercial plots, houses",
    status: "70% Complete",
    link: "https://samson-property.pages.dev/listings/commercial-plot-mombasa",
  },
  {
    title: "Nebraska Lounge",
    type: "Restaurant & Lounge Website",
    desc: "Menu, gallery, booking system, location",
    status: "In Progress",
    link: "https://nebraska-lounge.pages.dev/",
  },
  {
    title: "Ugunja Daily Report",
    type: "News & Directory Website",
    desc: "Local news site + directory for businesses and colleges in Siaya",
    status: "In Progress",
    link: "https://ugunja-daily-report.pages.dev/#",
  },
]

function CaseStudyCard({ study }) {
  return (
    <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-start gap-4 mb-6">
        {study.logo ? (
          <img src={study.logo} alt={study.title} className="w-14 h-14 rounded-xl object-cover border border-gray-200" />
        ) : (
          <span className="text-4xl">🎨</span>
        )}
        <div>
          <h4 className="text-2xl font-bold text-navy">{study.title}</h4>
          <p className="text-gold font-semibold text-sm">{study.client}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mb-6">
        <div className="bg-red-50 rounded-xl p-5 border border-red-100">
          <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-2">Problem</p>
          <p className="text-gray-600 text-sm">{study.problem}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">Solution</p>
          <p className="text-gray-600 text-sm">{study.solution}</p>
        </div>
        <div className="bg-green-50 rounded-xl p-5 border border-green-100">
          <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-2">Result</p>
          <p className="text-gray-600 text-sm">{study.result}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        {study.metrics.map((m, i) => (
          <span key={i} className="bg-navy/5 text-navy text-xs font-semibold px-4 py-2 rounded-full border border-navy/10">
            ✓ {m}
          </span>
        ))}
      </div>

      <a
        href={study.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 gradient-gold text-navy font-bold px-6 py-3 rounded-lg hover:brightness-110 transition-all text-sm"
      >
        Visit Live Site →
      </a>
    </div>
  )
}

function ProjectCard({ project, badge }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
      {project.logo && (
        <div className="flex items-center gap-3 mb-4">
          <img src={project.logo} alt={project.title} className="w-10 h-10 rounded-lg object-cover border border-gray-200" />
        </div>
      )}
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold text-gold bg-gold/10 px-3 py-1 rounded-full">
          {project.type}
        </span>
        {badge && (
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${badge.color}`}>
            {badge.label}
          </span>
        )}
      </div>
      <h4 className="text-lg font-bold text-navy mb-2">{project.title}</h4>
      {project.client && (
        <p className="text-sm text-gray-500 mb-1">{project.client}</p>
      )}
      <p className="text-gray-600 text-sm mb-3">{project.desc}</p>
      {project.tech && (
        <p className="text-xs text-gray-400 mb-2">Tech: {project.tech}</p>
      )}
      {project.result && (
        <p className="text-xs text-gray-400 mb-2">Result: {project.result}</p>
      )}
      {project.status && (
        <p className="text-sm font-semibold text-gold mb-2">{project.status}</p>
      )}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gold-dark text-sm font-semibold hover:underline"
      >
        Visit Site →
      </a>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section className="py-20 bg-white" id="portfolio">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Case Studies</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Real Projects, Real Results</h3>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            See how we solved real business problems — from idea to launch.
          </p>
        </div>

        <div className="space-y-10 mb-20">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={i} study={study} />
          ))}
        </div>

        <div className="mb-16">
          <h4 className="text-2xl font-bold text-navy mb-8 flex items-center gap-3">
            <span className="text-2xl">✅</span> More Completed Projects
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {completed.map((project, i) => (
              <ProjectCard key={i} project={project} />
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-2xl font-bold text-navy mb-8 flex items-center gap-3">
            <span className="text-2xl">🚧</span> Ongoing Projects
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ongoing.map((project, i) => (
              <ProjectCard
                key={i}
                project={project}
                badge={{ label: project.status, color: "bg-amber-100 text-amber-800" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
