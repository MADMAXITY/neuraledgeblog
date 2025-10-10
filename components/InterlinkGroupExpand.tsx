"use client"

import React, { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/lib/types'

interface InterlinkGroupExpandProps {
    posts: Post[]
}

export default function InterlinkGroupExpand({ posts }: InterlinkGroupExpandProps) {
    const [showAll, setShowAll] = React.useState(false)
    const [scrollPosition, setScrollPosition] = React.useState(0)
    const containerRef = useRef<HTMLDivElement>(null)
    const displayItems = showAll ? posts : posts.slice(0, 3)
    const hasMore = posts.length > 3

    // Preserve scroll position when toggling
    useLayoutEffect(() => {
        if (scrollPosition > 0) {
            window.scrollTo(0, scrollPosition)
            setScrollPosition(0) // Reset after applying
        }
    }, [showAll, scrollPosition])

    return (
        <div ref={containerRef} className="mb-8 rounded-3xl border border-token-muted bg-token-surface p-6">
            <div className="mb-8 text-center">
                <h3 className="font-heading text-2xl bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]">
                    Deep Dive
                </h3>
                <p className="mt-3 text-sm text-textSecondary">
                    Explore more insights on this topic
                </p>
            </div>
            <div className="grid gap-4">
                {displayItems.map((post, linkIdx) => (
                    <Link key={linkIdx} href={`/blog/${post.slug}`} className="group block no-underline">
                        <div className="block rounded-2xl border border-token-muted bg-gradient-to-br from-blue-900/20 to-cyan-900/20 p-4 no-underline transition-colors hover:from-blue-800/30 hover:to-cyan-800/30 h-full">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="relative w-32 h-32 overflow-hidden rounded-lg flex-shrink-0">
                                    {post.cover ? (
                                        <Image
                                            src={post.cover}
                                            alt=""
                                            fill
                                            className="object-cover rounded-lg"
                                            sizes="(min-width: 640px) 160px, 100vw"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 rounded-lg flex items-center justify-center">
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                                <div className="w-4 h-4 rounded bg-white/20"></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 sm:self-start flex flex-col gap-1">
                                    <h4 className="font-heading text-lg text-textPrimary">{post.title}</h4>
                                    <p className="text-sm text-textSecondary">{post.summary}</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            {hasMore && (
                <div className="mt-6 text-center">
                    <button
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()

                            // Store the current position of the interlink section
                            const sectionTop = containerRef.current?.offsetTop || 0

                            // Update state
                            setShowAll(!showAll)

                            // Immediately scroll to keep the section in view
                            requestAnimationFrame(() => {
                                window.scrollTo({
                                    top: sectionTop - 100, // Keep some space above
                                    left: 0,
                                    behavior: 'instant'
                                })
                            })
                        }}
                        className="text-textSecondary hover:text-token-primary transition-colors duration-200 cursor-pointer"
                        type="button"
                    >
                        {showAll ? 'Show Less' : `Show All (${posts.length})`}
                    </button>
                </div>
            )}
        </div>
    )
}

