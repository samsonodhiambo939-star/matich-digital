import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section className="py-20 bg-navy">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-gray-300 text-lg mb-8">
          No Deposit Needed. You Pay After You See The Website.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/254715664423?text=Hi%20MatichDigital!%20I%20want%20to%20start%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-gold text-navy font-bold px-8 py-4 rounded-lg text-lg hover:brightness-110 transition-all shadow-lg"
          >
            WhatsApp Us Now
          </a>
          <Link
            href="/contact"
            className="bg-transparent border-2 border-gold text-gold font-bold px-8 py-4 rounded-lg text-lg hover:bg-gold hover:text-navy transition-all"
          >
            Contact Us 👉
          </Link>
        </div>
      </div>
    </section>
  )
}
