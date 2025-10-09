import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/lib/types'

interface InterlinkCardProps {
    post: Post
    variant?: 'default' | 'compact'
}

export default function InterlinkCard({ post, variant = 'default' }: InterlinkCardProps) {
    const wrapperClass =
        variant === 'compact'
            ? 'block rounded-2xl border border-white/10 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 p-4 no-underline transition-colors hover:from-blue-800/30 hover:to-cyan-800/30 h-full'
            : 'my-8 block rounded-3xl ring-1 ring-white/10 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 p-6 no-underline transition-colors hover:from-blue-800/30 hover:to-cyan-800/30 h-full'

    const layoutClass = 'flex flex-col sm:flex-row gap-4'
    const textWrapperClass = 'flex-1 sm:self-start flex flex-col gap-1'
    const titleClass = 'font-heading text-lg text-textPrimary'
    const imageWrapperClass = 'relative w-32 h-32 overflow-hidden rounded-lg flex-shrink-0'

    return (
        <Link href={`/blog/${post.slug}`} className={wrapperClass}>
            <div className={layoutClass}>
                <div className={imageWrapperClass}>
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
                <div className={textWrapperClass}>
                    <h4 className={titleClass}>{post.title}</h4>
                    <p className="text-sm text-textSecondary">{post.summary}</p>
                </div>
            </div>
        </Link>
    )
}
