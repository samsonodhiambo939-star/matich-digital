export default function Team() {
  const team = [
    {
      name: "Sam Oketch",
      role: "Frontend Developer",
      photo: "/sam-oketch.webp",
      bio: "Specializes in crafting beautiful, responsive interfaces that deliver a seamless user experience.",
    },
    {
      name: "Michael Kiprotich",
      role: "Backend Developer",
      photo: "/michael-kiprotich.webp",
      bio: "Builds robust APIs, databases, and server-side logic that power your applications.",
    },
    {
      name: "Daniel Mitch",
      role: "Full-Stack Developer",
      photo: "/daniel-mitch.webp",
      bio: "Bridges frontend and backend, ensuring smooth integration and project delivery.",
    },
  ]

  return (
    <section className="py-20 bg-white" id="team">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Our Team</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">The People Behind Matich Digital</h3>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            A dedicated team of three developers working together to deliver quality digital solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-28 h-28 rounded-full mx-auto mb-5 overflow-hidden border-2 border-gold/30 shadow-lg">
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-navy">{member.name}</h4>
              <p className="text-gold font-semibold text-sm mb-3">{member.role}</p>
              <p className="text-gray-500 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
