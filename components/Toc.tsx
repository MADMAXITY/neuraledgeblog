"use client"
import { useEffect, useMemo, useState, useRef } from 'react'

type TocItem = { id: string; text: string; level: 1 | 2 | 3 | 4 | 5 | 6 }

export default function Toc({ items }: { items: TocItem[] }) {
    const [active, setActive] = useState<string | null>(null)
    const navRef = useRef<HTMLElement>(null)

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

    useEffect(() => {
        if (!active) return
        const element = document.getElementById(`toc-${active}`)
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
            })
        }
    }, [active])

    useEffect(() => {
        const navElement = navRef.current
        if (!navElement) return

        const handleWheel = (e: WheelEvent) => {
            const { scrollTop, scrollHeight, clientHeight } = navElement
            const isAtTop = scrollTop === 0
            const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1

            if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
                e.preventDefault()
            }
        }

        navElement.addEventListener('wheel', handleWheel, { passive: false })

        return () => {
            navElement.removeEventListener('wheel', handleWheel)
        }
    }, [])

    const onClick = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault()
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    if (items.length === 0) return null

    return (
        <nav ref={navRef} className="max-h-96 overflow-y-auto thin-scrollbar">
            <div className="mb-4 font-heading text-sm text-token-secondary">ON THIS PAGE</div>
            <ul className="space-y-1 text-sm font-medium font-inter text-token-secondary">
                {items.map((i) => {
                    const isActive = active === i.id
                    const classes = isActive ? 'text-token-primary' : 'text-token-secondary hover:text-token-primary'
                    const indent =
                        {
                            1: '',
                            2: 'pl-2',
                            3: 'pl-4',
                            4: 'pl-6',
                            5: 'pl-8',
                            6: 'pl-10',
                        }[i.level] || ''

                    return (
                        <li key={i.id} id={`toc-${i.id}`} className={indent}>
                            <a href={`#${i.id}`} onClick={onClick(i.id)} className={`block px-3 py-2 text-left transition-colors duration-200 ${classes}`}>
                                {i.text}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
} 
