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
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white/5 transition duration-300 group-hover:bg-white/10">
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
                <h3 className="mt-2 font-heading text-base leading-tight text-white transition-colors duration-200 group-hover:text-white/80">
                    {title}
                </h3>
                <div className="mt-2 flex items-center gap-3 text-sm font-semibold font-body">
                    {primaryTag ? (
                        <>
                            <span className="text-white">{primaryTag}</span>
                            <span className="h-1 w-1 rounded-full bg-white/30" />
                        </>
                    ) : null}
                    <time className="text-white/55">{formattedDate}</time>
                </div>
            </article>
        </Link>
    )
}
