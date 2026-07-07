const techs = [
  { name: "Next.js", emoji: "▲" },
  { name: "React", emoji: "⚛️" },
  { name: "Node.js", emoji: "💚" },
  { name: "Python", emoji: "🐍" },
  { name: "Tailwind CSS", emoji: "🎨" },
  { name: "MongoDB", emoji: "🍃" },
  { name: "PostgreSQL", emoji: "🐘" },
  { name: "Docker", emoji: "🐳" },
  { name: "Cloudflare", emoji: "☁️" },
  { name: "Git", emoji: "🔀" },
]

export default function TechStack() {
  return (
    <section className="py-16 bg-white" id="tech-stack">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Tech Stack</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">Technologies We Use</h3>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {techs.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-5 py-3 hover:border-gold hover:shadow-md transition-all duration-300"
            >
              <span className="text-lg">{tech.emoji}</span>
              <span className="text-navy font-semibold text-sm">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
