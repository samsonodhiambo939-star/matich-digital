export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">About Us</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
              Hi, we&apos;re <span className="text-gold">Matich Digital</span>
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              We&apos;re a team of full-stack web developers based in Nairobi, Kenya. We build websites, POS systems,
              management systems, and mobile apps for businesses in Kenya and worldwide.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <h4 className="font-bold text-navy">We Come To You</h4>
                  <p className="text-gray-500">We travel to any business anywhere in Kenya to discuss your project face-to-face</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-2xl">💎</span>
                <div>
                  <h4 className="font-bold text-navy">No Deposit Needed</h4>
                  <p className="text-gray-500">We deliver first. You only pay when you&apos;re happy with the work</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-2xl">📱</span>
                <div>
                  <h4 className="font-bold text-navy">Lipa Mdogo Mdogo</h4>
                  <p className="text-gray-500">Small businesses can pay in installments</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-2xl">🔧</span>
                <div>
                  <h4 className="font-bold text-navy">After Support</h4>
                  <p className="text-gray-500">We don&apos;t disappear after launch</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-navy rounded-2xl p-8 text-center">
              <div className="w-40 h-40 rounded-full mx-auto mb-6 overflow-hidden border-2 border-gold/30 shadow-lg">
                <img src="/matich-digital-team.webp" alt="Matich Digital Team" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-white text-xl font-bold">Matich Digital</h4>
              <p className="text-gold">Full-Stack Web Developers</p>
              <p className="text-gray-400 text-sm mt-4">
                Nairobi, Kenya | Serving Worldwide
              </p>
              <div className="mt-6 flex justify-center">
                <span className="text-6xl">🇰🇪</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
