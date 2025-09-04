"use client"
import { useMemo, useState } from 'react'
import PostCard from '@/components/PostCard'
import type { Post } from '@/lib/posts'

export default function BlogIndexClient({ posts }: { posts: Post[] }) {
  const allTags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort(), [posts])
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [count, setCount] = useState(9)

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const okTag = activeTag ? p.tags.includes(activeTag) : true
      const okQuery = query
        ? (p.title + ' ' + p.summary + ' ' + p.tags.join(' '))
            .toLowerCase()
            .includes(query.toLowerCase())
        : true
      return okTag && okQuery
    })
  }, [posts, query, activeTag])

  const visible = filtered.slice(0, count)

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="font-heading text-3xl">Blog</h1>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts…"
          className="w-full md:w-80 rounded-2xl bg-white/5 px-4 py-2 text-sm ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-accentCyan/50"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`rounded-2xl px-3 py-1 text-xs ring-1 transition ${
              activeTag === null
                ? 'bg-white/10 text-textPrimary ring-white/20'
                : 'bg-white/5 text-textSecondary ring-white/10 hover:ring-white/20'
            }`}
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTag(t === activeTag ? null : t)}
              className={`rounded-2xl px-3 py-1 text-xs ring-1 transition ${
                activeTag === t
                  ? 'bg-white/10 text-textPrimary ring-white/20'
                  : 'bg-white/5 text-textSecondary ring-white/10 hover:ring-white/20'
              }`}
            >
              #{t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <PostCard key={p.slug} {...p} />
        ))}
      </div>

      {visible.length < filtered.length && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setCount((c) => c + 9)}
            className="rounded-2xl bg-white/5 px-4 py-2 text-sm text-textPrimary ring-1 ring-white/10 hover:bg-white/10 hover:ring-white/20"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  )
} 