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
import { Container, Typography, Box, Chip } from '@mui/material'

export const dynamic = 'force-dynamic'
export const revalidate = 0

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
            <Box sx={{ display: 'flex', width: '100%', px: { xs: 2, sm: 3, xl: 4 } }}>
                <Box component="aside" sx={{ display: { xs: 'none', lg: 'block' }, width: '280px' }}>
                    <Box sx={{ position: 'sticky', top: '8rem', ml: -1 }}>
                        <Toc items={tocItems as any} />
                    </Box>
                </Box>
                <Box sx={{ width: '100%', minWidth: 0, flex: 1 }}>
                    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 }, textAlign: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 3 }}>
                            <Typography 
                                component="time" 
                                variant="body2"
                                sx={{ 
                                    color: 'var(--text-secondary)',
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                }}
                            >
                                {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </Typography>
                            {post.tags?.[0] && (
                                <>
                                    <Box
                                        sx={{
                                            height: '4px',
                                            width: '4px',
                                            borderRadius: '50%',
                                            backgroundColor: 'rgba(156, 163, 175, 0.6)',
                                        }}
                                    />
                                    <Chip 
                                        label={post.tags[0]}
                                        size="small"
                                        sx={{
                                            backgroundColor: 'rgba(34, 211, 238, 0.1)',
                                            color: 'var(--accent-cyan)',
                                            fontWeight: 600,
                                            fontSize: '0.75rem',
                                            height: '24px',
                                            border: '1px solid rgba(34, 211, 238, 0.2)',
                                        }}
                                    />
                                </>
                            )}
                        </Box>
                        <Typography 
                            variant="h1" 
                            component="h1"
                            sx={{ 
                                mt: 2,
                                fontFamily: 'var(--font-space-grotesk)',
                                fontSize: { xs: '2.5rem', md: '3.5rem' },
                                fontWeight: 700,
                                lineHeight: 1.2,
                                letterSpacing: '-0.02em',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {post.title}
                        </Typography>
                        <Typography 
                            variant="h5" 
                            sx={{ 
                                mt: 4,
                                fontSize: { xs: '1.125rem', md: '1.25rem' },
                                lineHeight: 1.6,
                                color: 'var(--text-secondary)',
                                maxWidth: '42rem',
                                mx: 'auto',
                            }}
                        >
                            {post.summary}
                        </Typography>
                    </Container>

                    {post.cover && (
                        <Box 
                            sx={{ 
                                position: 'relative',
                                my: 6,
                                mx: 'auto',
                                width: '100%',
                                maxWidth: '80rem',
                                aspectRatio: '16 / 9',
                                overflow: 'hidden',
                                borderRadius: '1.5rem',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                backgroundColor: 'var(--surface)',
                            }}
                        >
                            <Image src={post.cover} alt={post.title} fill style={{ objectFit: 'cover' }} sizes="(min-width:1280px) 1024px, 100vw" />
                        </Box>
                    )}

                    <Container component="article" maxWidth="lg" sx={{ pb: 8, px: { xs: 2, sm: 4, md: 6 } }}>
                        <JsonRenderer content={post.content} interlinkedPosts={interlinkedPosts} />
                    </Container>
                </Box>
            </Box>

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
