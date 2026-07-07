import { getAllPosts, getPost } from '@/data/blog-posts'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }) {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: `${post.title} | MatichDigital`, description: post.excerpt },
  }
}

export default function BlogPost({ params }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link href="/blog" className="text-gold font-semibold hover:underline mb-8 inline-block">
          ← Back to Blog
        </Link>

        <div className="flex items-center gap-3 text-sm text-gray-400 mb-4">
          <span>{post.date}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>{post.readTime}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-8 leading-tight">{post.title}</h1>

        <div
          className="prose prose-gray max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>

      <style>{`
        .prose h2 { font-size: 1.5rem; font-weight: 700; color: #0A2540; margin-top: 2rem; margin-bottom: 0.75rem; }
        .prose p { font-size: 1.0625rem; line-height: 1.8; color: #4a4a4a; margin-bottom: 1.25rem; }
        .prose strong { color: #0A2540; }
        .prose em { color: #D4AF37; }
      `}</style>
    </div>
  )
}
