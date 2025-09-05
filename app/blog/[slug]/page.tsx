import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { readAllPosts, readPostBySlug } from '@/lib/posts'
import JsonRenderer from '@/components/JsonRenderer'
import ProgressBar from '@/components/ProgressBar'
import ShareBar from '@/components/ShareBar'
import type { Metadata } from 'next'
import { absoluteUrl, articleJsonLd } from '@/lib/seo'
import Toc from '@/components/Toc'

export function generateStaticParams() {
  return readAllPosts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = readPostBySlug(params.slug)
  if (!post) return {}
  const canonical = absoluteUrl(`/blog/${post.slug}`)
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: canonical,
      images: post.cover ? [{ url: post.cover }] : undefined,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: post.cover ? [post.cover] : undefined,
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = readPostBySlug(params.slug)
  if (!post) return notFound()

  const all = readAllPosts()
  const idx = all.findIndex((p) => p.slug === post.slug)
  const prev = idx > 0 ? all[idx - 1] : null
  const next = idx < all.length - 1 ? all[idx + 1] : null

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blog') },
      { '@type': 'ListItem', position: 3, name: post.title, item: absoluteUrl(`/blog/${post.slug}`) },
    ],
  }

  const tocItems = post.content
    .filter((n) => n.type === 'heading')
    .map((n) => ({ id: slugify((n as any).text), text: (n as any).text, level: (n as any).level }))

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({
          slug: post.slug,
          title: post.title,
          description: post.summary,
          date: post.date,
          image: post.cover,
        })) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ProgressBar />
      <ShareBar />
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10">
        <Toc items={tocItems as any} />
        <article className="mx-auto max-w-3xl">
          {post.cover && (
            <div className="relative mb-6 w-full aspect-video overflow-hidden rounded-3xl ring-1 ring-white/10 bg-white/5">
              <Image src={post.cover} alt="" fill className="object-contain" sizes="(min-width:1024px) 768px, 100vw" />
            </div>
          )}
          <div className="text-xs text-textSecondary">
            <span>{new Date(post.date).toLocaleDateString()}</span>
            {post.readingTimeMinutes ? <span className="ml-2">· {post.readingTimeMinutes} min read</span> : null}
          </div>
          <h1 className="mt-2 font-heading text-3xl text-textPrimary">{post.title}</h1>
          <div className="mt-6">
            <JsonRenderer content={post.content} />
          </div>
        </article>
      </div>

      <nav className="mx-auto max-w-3xl px-6 pb-16">
        <div className="flex justify-between gap-4">
          {prev ? (
            <Link href={`/blog/${prev.slug}`} className="group flex-1 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 hover:ring-white/20">
              <div className="text-xs text-textSecondary">Previous</div>
              <div className="font-heading group-hover:gradient-text">{prev.title}</div>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/blog/${next.slug}`} className="group flex-1 text-right rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 hover:ring-white/20">
              <div className="text-xs text-textSecondary">Next</div>
              <div className="font-heading group-hover:gradient-text">{next.title}</div>
            </Link>
          ) : <div />}
        </div>
      </nav>
    </div>
  )
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
} 