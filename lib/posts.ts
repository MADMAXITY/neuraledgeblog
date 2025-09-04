import fs from 'node:fs'
import path from 'node:path'

export type ContentNode =
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'divider' }
  | { type: 'callout'; calloutType: 'tip' | 'note' | 'warn' | 'info'; text: string }
  | { type: 'image'; src: string; alt?: string; caption?: string }
  | { type: 'code'; language?: string; code: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | {
      type: 'featuresGrid'
      items: Array<{ icon?: string; title: string; text: string }>
    }
  | {
      type: 'iconBar'
      items: Array<{ icon?: string; title: string; text: string }>
    }
  | {
      type: 'statsList'
      heading?: string
      caption?: string
      items: Array<{ value: string; text: string }>
    }

export type Post = {
  slug: string
  title: string
  date: string
  tags: string[]
  summary: string
  cover?: string
  content: ContentNode[]
  readingTimeMinutes?: number
}

const CONTENT_DIR = path.join(process.cwd(), 'content')

export function readAllPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.json'))

  const posts = files
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8')
      const json = JSON.parse(raw) as Post
      const readingTimeMinutes = computeReadingTime(json)
      return { ...json, readingTimeMinutes }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return posts
}

export function readPostBySlug(slug: string): Post | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.json`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const json = JSON.parse(raw) as Post
  const readingTimeMinutes = computeReadingTime(json)
  return { ...json, readingTimeMinutes }
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
}

export function filterPostsByTag(posts: Post[], tag: string): Post[] {
  const t = tag.toLowerCase()
  return posts.filter((p) => p.tags.some((x) => x.toLowerCase() === t))
}

export function searchPosts(posts: Post[], query: string): Post[] {
  const q = query.trim().toLowerCase()
  if (!q) return posts
  return posts.filter((p) =>
    (p.title + ' ' + p.summary + ' ' + p.tags.join(' ')).toLowerCase().includes(q)
  )
}

export function paginate<T>(items: T[], page: number, pageSize: number): { items: T[]; total: number } {
  const start = (page - 1) * pageSize
  return { items: items.slice(start, start + pageSize), total: items.length }
}

function computeReadingTime(post: Post): number {
  const words = countWords(post)
  const wordsPerMinute = 220 // premium blog pacing
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

function countWords(post: Post): number {
  const text = [post.title, post.summary]
    .concat(
      post.content.map((n) => {
        if (n.type === 'paragraph') return n.text
        if (n.type === 'heading') return n.text
        if (n.type === 'quote') return n.text
        if (n.type === 'list') return n.items.join(' ')
        if (n.type === 'code') return ''
        if (n.type === 'callout') return n.text
        if (n.type === 'featuresGrid') return n.items.map((i) => `${i.title} ${i.text}`).join(' ')
        if (n.type === 'iconBar') return n.items.map((i) => `${i.title} ${i.text}`).join(' ')
        if (n.type === 'statsList') return [n.heading || '', n.items.map((i) => i.text).join(' ')].join(' ')
        return ''
      })
    )
    .join(' ')
  return text.split(/\s+/).filter(Boolean).length
} 