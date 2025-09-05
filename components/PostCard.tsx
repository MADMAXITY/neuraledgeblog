'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { TagPill } from './TagPill'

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
  const { slug, title, date, tags, summary, cover, readingTimeMinutes } = props
  return (
    <Link href={`/blog/${slug}`} prefetch className="group h-full">
      <motion.article
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        whileHover={{ scale: 1.03 }}
        className="relative flex h-full flex-col overflow-hidden rounded-3xl ring-1 ring-white/10 bg-surface/60 backdrop-blur shadow-soft transition"
      >
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'linear-gradient(120deg, rgba(127,29,255,0.15), rgba(255,0,128,0.12))', maskImage: 'radial-gradient(60% 60% at 30% 0%, #000 60%, transparent 100%)' }} />
        {cover ? (
          <div className="relative w-full aspect-video bg-white/5">
            <Image src={cover} alt="" fill className="object-contain" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
          </div>
        ) : (
          <div className="h-2 bg-gradient-to-r from-[#7F1DFF] to-[#FF0080]" />
        )}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between text-xs text-textSecondary">
            <span>{new Date(date).toLocaleDateString()}</span>
            {readingTimeMinutes ? <span>{readingTimeMinutes} min read</span> : null}
          </div>
          <h3 className="mt-2 font-heading text-lg text-textPrimary group-hover:gradient-text transition line-clamp-2">
            {title}
          </h3>
          <p className="mt-2 text-sm text-textSecondary line-clamp-3">{summary}</p>
          <div className="mt-auto pt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <TagPill key={t} tag={t} href={`/blog?tag=${encodeURIComponent(t)}`} />
            ))}
          </div>
        </div>
      </motion.article>
    </Link>
  )
} 