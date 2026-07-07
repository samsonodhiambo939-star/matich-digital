export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-navy overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center">
          <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4 animate-fade-in-up">
            Matich Digital
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up animate-delay-100">
            We Build Websites, Systems
            <br />
            <span className="text-gold">& Apps That Get You Clients</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up animate-delay-200">
            We&apos;re a team of Web Developers from Nairobi, Kenya. We work with businesses worldwide.
            <br />
            We travel to you, deliver the work first, then you pay. <span className="text-gold font-semibold">Lipa Mdogo Mdogo</span> available.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10 animate-fade-in-up animate-delay-300">
            <a
              href="#portfolio"
              className="gradient-gold text-navy font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all duration-300 shadow-lg"
            >
              See Our Work
            </a>
            <a
              href="https://wa.me/254715664423?text=Hi%20MatichDigital!%20I%20want%20a%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-gold text-gold font-bold px-8 py-4 rounded-lg text-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              WhatsApp Me: Book Free Consultation
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 animate-fade-in-up animate-delay-400">
            <span className="flex items-center gap-2">✅ <span className="text-gray-200">9+ Projects Delivered</span></span>
            <span className="flex items-center gap-2">✅ <span className="text-gray-200">No Deposit Required</span></span>
            <span className="flex items-center gap-2">✅ <span className="text-gray-200">Countrywide Support</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
