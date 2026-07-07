import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src="/logo.webp" alt="MatichDigital" className="h-12 w-12 rounded-lg object-cover" />
            <div>
              <h3 className="text-white text-2xl font-bold">
                Matich<span className="text-gold">Digital</span>
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Websites | Systems | Mobile Apps
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/services" className="text-gray-400 hover:text-gold transition-colors">Services</Link>
            <Link href="/portfolio" className="text-gray-400 hover:text-gold transition-colors">Portfolio</Link>
            <Link href="/about" className="text-gray-400 hover:text-gold transition-colors">About</Link>
            <Link href="/faq" className="text-gray-400 hover:text-gold transition-colors">FAQ</Link>
            <Link href="/contact" className="text-gray-400 hover:text-gold transition-colors">Contact</Link>
            <Link href="/blog" className="text-gray-400 hover:text-gold transition-colors">Blog</Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2026 Matich Digital. Websites | Systems | Mobile Apps. Based in Nairobi, Serving the World.
          </p>
        </div>
      </div>
    </footer>
  )
}
