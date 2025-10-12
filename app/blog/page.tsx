import { readAllPosts } from '@/lib/posts'
import BlogIndexClient from '@/components/BlogIndexClient'
import type { Metadata } from 'next'
import { absoluteUrl, blogJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Latest posts from NeuralEdge Lab — AI-automation & research.',
  alternates: { canonical: absoluteUrl('/blog') },
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BlogIndexPage() {
  const posts = await readAllPosts()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd()) }} />
      <BlogIndexClient posts={posts} />
    </>
  )
} 
