"use client"
import { useEffect, useMemo, useRef, useState } from 'react'
import PostCard from '@/components/PostCard'
import type { Post } from '@/lib/types'

export default function BlogIndexClient({ posts }: { posts: Post[] }) {
    const allTags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort(), [posts])
    const [activeTag, setActiveTag] = useState<string | null>(null)
    const [count, setCount] = useState(12)

    const navRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const el = navRef.current
        if (!el) return

        const handleWheel = (event: WheelEvent) => {
            event.preventDefault()
            event.stopPropagation()
            el.scrollTop += event.deltaY
        }

        el.addEventListener('wheel', handleWheel, { passive: false })
        return () => el.removeEventListener('wheel', handleWheel)
    }, [])

    const filtered = useMemo(() => {
        return posts.filter((p) => {
            const matchesTag = activeTag ? p.tags.includes(activeTag) : true
            return matchesTag
        })
    }, [posts, activeTag])

    const visible = filtered.slice(0, count)

    return (
        <div className="w-full px-4 pb-20 pt-12 sm:px-6 xl:px-8">
            <div className="flex w-full flex-col gap-12 lg:flex-row lg:items-start lg:gap-8">
                <aside className="lg:w-[200px] lg:pl-0 -ml-2 lg:mt-6">
                    <div className="sticky top-28 w-[200px] max-h-[calc(100vh-8rem)] flex flex-col">
                        <div className="hidden lg:block mb-6 h-10"></div>
                        <nav
                            ref={navRef}
                            className="max-h-[28rem] overflow-y-auto thin-scrollbar space-y-1 text-sm font-medium font-inter text-token-secondary"
                        >
                            <FilterItem label="All" active={activeTag === null} onClick={() => setActiveTag(null)} />
                            {allTags.map((tag) => (
                                <FilterItem
                                    key={tag}
                                    label={tag}
                                    active={activeTag === tag}
                                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                                />
                            ))}
                        </nav>
                    </div>
                </aside>

                <section className="flex-1 -ml-4">
                    <div className="mb-8">
                        <h1 className="text-5xl font-semibold text-token-primary">Blogs</h1>
                    </div>
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
                        {visible.map((post) => (
                            <PostCard key={post.slug} {...post} />
                        ))}
                    </div>

                    {visible.length < filtered.length && (
                        <div className="mt-14 flex justify-center lg:justify-start">
                            <button
                                onClick={() => setCount((c) => c + 8)}
                                className="rounded-full border border-token-muted bg-token-surface px-7 py-2.5 text-sm font-semibold text-token-primary transition hover:opacity-90"
                            >
                                Load more
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}

function FilterItem({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
    const base = 'block px-3 py-2 text-left transition-colors duration-200'
    const state = active ? ' text-token-primary' : ' text-token-secondary hover:text-token-primary'
    return (
        <button onClick={onClick} className={base + state}>
            {label}
        </button>
    )
}
