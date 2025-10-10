import { notFound } from 'next/navigation'
import Image from 'next/image'
import { findSimilarPosts, getAllSlugs, readAllPosts, readPostBySlug } from '@/lib/posts'
import type { Post } from '@/lib/types'
import JsonRenderer from '@/components/JsonRenderer'
import ProgressBar from '@/components/ProgressBar'
import ShareBar from '@/components/ShareBar'
import type { Metadata } from 'next'
import { absoluteUrl, articleJsonLd } from '@/lib/seo'
import Toc from '@/components/Toc'
import Footer from '@/components/Footer'
import SimilarPosts from '@/components/SimilarPosts'

export async function generateStaticParams() {
    const slugs = await getAllSlugs()
    return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = await readPostBySlug(params.slug)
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

export default async function PostPage({ params }: { params: { slug: string } }) {
    const [post, all] = await Promise.all([
        readPostBySlug(params.slug),
        readAllPosts(),
    ])

    if (!post) return notFound()

    const similarPosts = findSimilarPosts(all, post, 3)
    const interlinkedPosts = Object.fromEntries(all.map((p) => [p.slug, p] as const)) as Record<string, Post>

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
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleJsonLd({
                        slug: post.slug,
                        title: post.title,
                        description: post.summary,
                        date: post.date,
                        image: post.cover,
                    }))
                }}
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
            <ProgressBar />
            <ShareBar />
            <div className="flex w-full px-4 sm:px-6 xl:px-8">
                <aside className="hidden lg:block w-[280px]">
                    <div className="sticky top-32 -ml-2">
                        <Toc items={tocItems as any} />
                    </div>
                </aside>
                <div className="w-full min-w-0 flex-1">
                    <div className="mx-auto max-w-3xl py-10 text-center">
                        <div className="mb-4 flex items-center justify-center gap-3 text-sm font-semibold font-body text-token-secondary">
                            <time>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                            {post.tags?.[0] && (
                                <>
                                    <span
                                        className="h-1 w-1 rounded-full"
                                        style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 60%, transparent)' }}
                                    />
                                    <span>{post.tags[0]}</span>
                                </>
                            )}
                        </div>
                        <h1 className="mt-2 font-heading text-5xl text-textPrimary">{post.title}</h1>
                        <p className="mt-6 text-lg text-textSecondary">{post.summary}</p>
                    </div>

                    {post.cover && (
                        <div className="relative my-12 mx-auto w-full max-w-5xl aspect-video overflow-hidden rounded-3xl ring-1 ring-white/10 bg-token-surface">
                            <Image src={post.cover} alt="" fill className="object-cover" sizes="(min-width:1280px) 1024px, 100vw" />
                        </div>
                    )}

                    <article className="mx-auto max-w-3xl">
                        <JsonRenderer content={post.content} interlinkedPosts={interlinkedPosts} />
                    </article>
                </div>
            </div>

            <SimilarPosts posts={similarPosts} />
            <Footer />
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
