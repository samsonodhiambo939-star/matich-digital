import Link from 'next/link'
import { getAllPosts } from '@/data/blog-posts'

export const metadata = {
  title: "Blog",
  description: "Articles and insights on web development, digital business, and tech in Kenya.",
  openGraph: { title: "Blog | MatichDigital", description: "Web development tips, guides and insights for Kenyan businesses." },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-4">Blog</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Tips, guides, and insights on web development, digital business, and tech in Kenya.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article
              key={i}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-lg font-bold text-navy mb-3 leading-snug">{post.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-block mt-4 text-gold text-sm font-semibold hover:underline"
              >
                Read More →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
