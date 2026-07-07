import Link from 'next/link'

const reviews = [
  {
    text: "Matich Digital delivered an amazing website for our interior design business. Professional, fast, and the no-deposit policy really showed their confidence in their work. Highly recommend!",
    author: "Fabinteriors",
    role: "Interior Design Company",
    initial: "F",
  },
  {
    text: "The Chama management system changed how we operate. Everything is digital now — contributions, reports, member management. Lipa Mdogo Mdogo made it affordable for us.",
    author: "Apwoche Chama",
    role: "Community Savings Group",
    initial: "A",
  },
]

export default function TestimonialsPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gold font-semibold tracking-widest uppercase mb-3">Testimonials</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-navy">What Clients Say</h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((review, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <div className="flex items-center gap-2 text-gold mb-4">
                {"★★★★★".split("").map((s, j) => <span key={j}>{s}</span>)}
              </div>
              <p className="text-gray-600 mb-6">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold">
                  {review.initial}
                </div>
                <div>
                  <p className="font-bold text-navy">{review.author}</p>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/portfolio"
            className="text-gold font-semibold hover:underline"
          >
            See All Reviews 👉
          </Link>
        </div>
      </div>
    </section>
  )
}
