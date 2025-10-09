import { readAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import BookCallButton from '@/components/BookCallButton'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'NeuralEdge Lab — Blog',
  description: 'AI-automation & research studio — insights, engineering, and ops.',
  alternates: { canonical: absoluteUrl('/') },
}

export default async function HomePage() {
  const posts = (await readAllPosts()).slice(0, 9)
  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full opacity-30" style={{ backgroundImage: 'linear-gradient(135deg, #7F1DFF, #FF0080)' }} />
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h1 className="font-heading text-4xl md:text-6xl tracking-tight">
            <span className="gradient-text">AI automation</span> that ships. Research that matters.
          </h1>
          <p className="mt-4 max-w-2xl text-textSecondary">
            NeuralEdge Lab is an AI-automation & research studio. Engineering notes, patterns, and production learnings.
          </p>
          <div className="mt-8">
            <BookCallButton />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-heading text-2xl">Latest Posts</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} {...p} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
} 
