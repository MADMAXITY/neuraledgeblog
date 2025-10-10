"use client"

import Link from "next/link"
import Image from "next/image"
import SearchIcon from "@mui/icons-material/Search"
import { useState, useEffect } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import ThemeToggle from "@/components/ThemeToggle"

export default function Header() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
    const [isSearchVisible, setIsSearchVisible] = useState(false)

    // When search params change (e.g. browser back/forward), update the input
    useEffect(() => {
        setSearchQuery(searchParams.get("q") || "")
    }, [searchParams])

    // When the component mounts, check if we should show the search bar
    useEffect(() => {
        if (searchParams.get("q")) {
            setIsSearchVisible(true)
        }
    }, [searchParams])

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newQuery = e.target.value
        setSearchQuery(newQuery)

        const params = new URLSearchParams(window.location.search)
        if (newQuery.trim()) {
            params.set('q', newQuery)
        } else {
            params.delete('q')
        }

        const targetPath = '/blog'
        if (pathname !== targetPath) {
            router.push(`${targetPath}?${params.toString()}`)
        } else {
            router.replace(`${targetPath}?${params.toString()}`)
        }
    }

    return (
        <header className="sticky top-0 z-40 border-b border-transparent bg-black/60 backdrop-blur">
            <div className="flex w-full items-center justify-between px-4 sm:px-6 xl:px-8 py-3">
                <Link href="/" className="flex items-center pl-1">
                    <Image src="/logo.png" alt="NeuralEdge Lab" width={132} height={32} priority className="h-10 w-auto" />
                </Link>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <nav className="hidden items-center gap-7 text-sm font-medium text-token-secondary md:flex">
                        <div className="flex items-center gap-3">
                            {isSearchVisible ? (
                                <form onSubmit={(e) => e.preventDefault()}>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        placeholder="Search..."
                                        className="rounded-md border border-token-muted bg-token-surface px-3 py-1 text-sm text-token-primary placeholder:text-[var(--text-secondary)] outline-none transition-colors focus:border-token-muted focus:opacity-90"
                                        autoFocus
                                        onBlur={() => {
                                            if (!searchQuery.trim()) {
                                                setIsSearchVisible(false)
                                            }
                                        }}
                                    />
                                </form>
                            ) : (
                                <button className="transition-colors hover:text-token-primary" onClick={() => setIsSearchVisible(true)}>
                                    <SearchIcon />
                                </button>
                            )}
                        </div>
                        <Link className="transition-colors hover:text-token-primary" href="/blog">
                            Blog
                        </Link>
                        <Link className="transition-colors hover:text-token-primary" href="/about">
                            About
                        </Link>
                        <Link className="transition-colors hover:text-token-primary" href="/contact">
                            Contact
                        </Link>
                        <a
                            className="group relative inline-flex items-center justify-center rounded-full bg-[#7c4ec7] px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#7c4ec7]/90"
                            href="https://neuraledge.live/book-a-call"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="relative z-10">Book A Call</span>
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    )
}
