import type { Post, ContentNode } from '@/lib/types'
import { getServiceSupabaseClient } from '@/lib/supabaseClient'

type PostRow = {
    id: string
    slug: string
    title: string
    summary: string
    tags: string[] | null
    cover: string | null
    content: ContentNode[]
    published_at: string
    reading_time_minutes: number | null
    created_at: string
    updated_at: string
}

function ensureArray<T>(value: T[] | null | undefined): T[] {
    return Array.isArray(value) ? value : []
}

function fromRow(row: PostRow): Post {
    const tags = ensureArray(row.tags)
    const readingTimeMinutes =
        typeof row.reading_time_minutes === 'number' && Number.isFinite(row.reading_time_minutes)
            ? row.reading_time_minutes
            : computeReadingTime({
                title: row.title,
                summary: row.summary,
                content: row.content,
            })

    return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        summary: row.summary,
        tags,
        cover: row.cover ?? undefined,
        content: row.content,
        date: row.published_at,
        readingTimeMinutes,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    }
}

export async function readAllPosts(): Promise<Post[]> {
    console.log('readAllPosts: fetching all posts')
    
    const supabase = getServiceSupabaseClient()
    const { data, error } = await supabase
        .from('blog_posts')
        .select(
            'id, slug, title, summary, tags, cover, content, published_at, reading_time_minutes, created_at, updated_at',
        )
        .order('published_at', { ascending: false })

    if (error) {
        console.error('readAllPosts error:', error)
        throw new Error(`Failed to load posts from Supabase: ${error.message}`)
    }

    console.log(`readAllPosts: fetched ${data ? data.length : 0} posts`)
    return (data ?? []).map(fromRow)
}

export async function readPostBySlug(slug: string): Promise<Post | null> {
    if (!slug) {
        console.error('readPostBySlug: slug is null or undefined')
        return null
    }
    
    console.log(`readPostBySlug: fetching post for slug "${slug}"`)
    
    const supabase = getServiceSupabaseClient()
    const { data, error } = await supabase
        .from('blog_posts')
        .select(
            'id, slug, title, summary, tags, cover, content, published_at, reading_time_minutes, created_at, updated_at',
        )
        .eq('slug', slug)
        .maybeSingle()

    if (error) {
        console.error(`readPostBySlug error for "${slug}":`, error)
        throw new Error(`Failed to load post "${slug}" from Supabase: ${error.message}`)
    }

    console.log(`readPostBySlug: result data =`, data ? 'found' : 'not found')
    
    if (!data) return null
    return fromRow(data)
}

export async function getAllSlugs(): Promise<string[]> {
    const supabase = getServiceSupabaseClient()
    const { data, error } = await supabase.from('blog_posts').select('slug')
    if (error) {
        throw new Error(`Failed to fetch slugs from Supabase: ${error.message}`)
    }
    return (data ?? []).map((row) => row.slug)
}

export function filterPostsByTag(posts: Post[], tag: string): Post[] {
    const t = tag.toLowerCase()
    return posts.filter((p) => p.tags.some((x) => x.toLowerCase() === t))
}

export function searchPosts(posts: Post[], query: string): Post[] {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) =>
        (p.title + ' ' + p.summary + ' ' + p.tags.join(' ')).toLowerCase().includes(q),
    )
}

export function findSimilarPosts(allPosts: Post[], currentPost: Post, count: number): Post[] {
    const currentTags = new Set(currentPost.tags.map((t) => t.toLowerCase()))
    const scoredPosts = allPosts
        .filter((p) => p.slug !== currentPost.slug)
        .map((p) => {
            const otherTags = new Set(p.tags.map((t) => t.toLowerCase()))
            const commonTags = new Set([...currentTags].filter((t) => otherTags.has(t)))
            return { ...p, score: commonTags.size }
        })
        .filter((p) => p.score > 0)
        .sort((a, b) => b.score - a.score)

    if (scoredPosts.length === 0) {
        return allPosts
            .filter((p) => p.slug !== currentPost.slug)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, count)
    }

    return scoredPosts.slice(0, count)
}

export function paginate<T>(items: T[], page: number, pageSize: number): { items: T[]; total: number } {
    const start = (page - 1) * pageSize
    return { items: items.slice(start, start + pageSize), total: items.length }
}

function wordCount(text?: string): number {
    if (!text) return 0
    return text.trim().split(/\s+/).length
}

function countWords(post: {
    title: string
    summary: string
    content: ContentNode[]
}): number {
    let totalWords = wordCount(post.title) + wordCount(post.summary)

    post.content.forEach((node) => {
        switch (node.type) {
            case 'heading':
            case 'paragraph':
            case 'callout':
                totalWords += wordCount((node as any).text)
                break
            case 'quote':
                totalWords += wordCount(node.text) + wordCount(node.cite)
                break
            case 'list':
                totalWords += wordCount(node.items.join(' '))
                break
            case 'featuresGrid':
            case 'iconBar':
                node.items.forEach((it) => {
                    totalWords += wordCount(it.title) + wordCount(it.text)
                })
                break
            case 'statsList':
                totalWords += wordCount(node.heading) + wordCount(node.caption)
                node.items.forEach((it) => {
                    totalWords += wordCount(it.text)
                })
                break
            case 'processSteps':
                node.items.forEach((it) => {
                    totalWords += wordCount(it.step) + wordCount(it.title) + wordCount(it.text)
                })
                break
            case 'ctaBlock':
                totalWords +=
                    wordCount(node.heading) + wordCount(node.text) + wordCount(node.buttonText)
                break
            case 'faq':
                node.items.forEach((it) => {
                    totalWords += wordCount(it.q) + wordCount(it.a)
                })
                break
            case 'table':
                totalWords += wordCount(node.headers.join(' '))
                node.rows.forEach((row) => {
                    totalWords += wordCount(row.join(' '))
                })
                break
            default:
                break
        }
    })
    return totalWords
}

export function computeReadingTime(post: {
    title: string
    summary: string
    content: ContentNode[]
}): number {
    const words = countWords(post)
    const wordsPerMinute = 220
    return Math.max(1, Math.ceil(words / wordsPerMinute))
}
