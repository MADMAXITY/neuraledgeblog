"use client"
import { useEffect, useMemo, useState } from 'react'

type TocItem = { id: string; text: string; level: 1 | 2 | 3 }

export default function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null)

  const ids = useMemo(() => items.map((i) => `#${i.id}`), [items])

  useEffect(() => {
    if (ids.length === 0) return
    const elements = ids
      .map((sel) => document.querySelector(sel) as HTMLElement | null)
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.target as HTMLElement).offsetTop - (b.target as HTMLElement).offsetTop)
        if (visible[0]) setActive((visible[0].target as HTMLElement).id)
      },
      { rootMargin: '0px 0px -65% 0px', threshold: [0, 1] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  const onClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (items.length === 0) return null

  return (
    <nav className="hidden lg:block self-start h-max sticky top-28 xl:top-32 pr-8 text-sm xl:text-base w-[280px] xl:w-[320px]">
      <div className="mb-3 font-heading text-xs uppercase tracking-wide text-textSecondary/80">On this page</div>
      <ul className="space-y-1.5">
        {items.map((i) => {
          const indent = i.level === 1 ? '' : i.level === 2 ? 'pl-3' : 'pl-6'
          const isActive = active === i.id
          return (
            <li key={i.id} className={indent}>
              <a
                href={`#${i.id}`}
                onClick={onClick(i.id)}
                className={`relative block rounded-md px-3 py-1.5 text-textSecondary hover:text-textPrimary hover:bg-white/5 transition ${
                  isActive ? 'text-textPrimary bg-white/5 border-l-2 border-l-[#7F1DFF]' : ''
                }`}
              >
                {i.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
} 