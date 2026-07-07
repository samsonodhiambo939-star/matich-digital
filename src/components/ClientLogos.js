const clients = [
  { name: "Fabinteriors", initials: "FI" },
  { name: "Wamby Creatives", initials: "WC" },
  { name: "Apwoche Chama", initials: "AC" },
  { name: "Nebraska Lounge", initials: "NL" },
  { name: "Kilimani West", initials: "KW" },
  { name: "Ugunja Daily", initials: "UD" },
  { name: "Star Search", initials: "SS" },
]

export default function ClientLogos() {
  return (
    <section className="py-16 bg-navy overflow-hidden border-y border-white/10">
      <div className="text-center mb-10 px-4">
        <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-2">
          TRUSTED BY 20+ KENYAN BUSINESSES
        </h2>
        <p className="text-gray-400 text-sm">
          From Nairobi to Siaya. No Deposit. Lipa Mdogo Mdogo.
        </p>
      </div>

      <div className="relative">
        <div className="flex animate-scroll gap-6" style={{ width: "max-content" }}>
          {[...clients, ...clients, ...clients].map((client, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/10 flex-shrink-0 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center text-gold text-sm font-bold">
                {client.initials}
              </div>
              <span className="text-white font-semibold text-sm whitespace-nowrap">{client.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
