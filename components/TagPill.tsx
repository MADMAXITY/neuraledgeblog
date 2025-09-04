import Link from 'next/link'

type Props = { tag: string; href?: string }

export function TagPill({ tag, href }: Props) {
  const content = (
    <span className="inline-flex items-center rounded-2xl bg-white/5 px-3 py-1 text-xs text-textSecondary ring-1 ring-white/10 hover:ring-white/20 transition">
      #{tag}
    </span>
  )
  return href ? (
    <Link href={href} prefetch className="focus:outline-none focus:ring-2 focus:ring-accentCyan/60 rounded-2xl">
      {content}
    </Link>
  ) : (
    content
  )
} 