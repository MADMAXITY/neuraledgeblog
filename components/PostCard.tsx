"use client"
import Link from 'next/link'
import Image from 'next/image'

export type PostCardProps = {
    slug: string
    title: string
    date: string
    tags: string[]
    summary: string
    cover?: string
    readingTimeMinutes?: number
}

export default function PostCard(props: PostCardProps) {
    const { slug, title, date, tags, cover } = props
    const primaryTag = tags?.[0]
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

    return (
        <Link href={`/blog/${slug}`} prefetch className="group block h-full">
            <article className="flex h-full flex-col">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-token-surface transition duration-300 group-hover:opacity-95">
                    {cover ? (
                        <Image
                            src={cover}
                            alt=""
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            sizes="(min-width:1600px) 18vw, (min-width:1280px) 21vw, (min-width:1024px) 26vw, (min-width:640px) 42vw, 90vw"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-[#1F1F2E] to-[#14141E]" />
                    )}
                </div>
                <h3 className="mt-2 font-heading text-base leading-tight text-token-primary transition-colors duration-200 group-hover:text-token-secondary">
                    {title}
                </h3>
                <div className="mt-2 flex items-center gap-3 text-sm font-semibold font-body">
                    {primaryTag ? (
                        <>
                            <span className="text-token-primary">{primaryTag}</span>
                            <span
                                className="h-1 w-1 rounded-full"
                                style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 60%, transparent)' }}
                            />
                        </>
                    ) : null}
                    <time className="text-token-secondary">{formattedDate}</time>
                </div>
            </article>
        </Link>
    )
}
