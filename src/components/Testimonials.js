export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Testimonials</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">What Clients Say</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
            <div className="flex items-center gap-2 text-gold mb-4">
              {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <p className="text-gray-600 mb-6">
&ldquo;Matich Digital delivered an amazing website for our interior design business. Professional, fast, and
               the no-deposit policy really showed their confidence in their work. Highly recommend!&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold">
                F
              </div>
              <div>
                <p className="font-bold text-navy">Fabinteriors</p>
                <p className="text-sm text-gray-500">Interior Design Company</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
            <div className="flex items-center gap-2 text-gold mb-4">
              {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <p className="text-gray-600 mb-6">
              &ldquo;The Chama management system changed how we operate. Everything is digital now - contributions,
              reports, member management. Lipa Mdogo Mdogo made it affordable for us.&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
              <div>
                <p className="font-bold text-navy">Apwoche Chama</p>
                <p className="text-sm text-gray-500">Community Savings Group</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
            <div className="flex items-center gap-2 text-gold mb-4">
              {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <p className="text-gray-600 mb-6">
&ldquo;The Matich Digital team came to our office in person, listened to what we needed, and built exactly that. Our
               creative agency now has a world-class portfolio site. Asant sana!&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold">
                W
              </div>
              <div>
                <p className="font-bold text-navy">Wamby Creatives</p>
                <p className="text-sm text-gray-500">Creative Agency</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
