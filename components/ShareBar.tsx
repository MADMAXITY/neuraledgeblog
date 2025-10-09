"use client"
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import XIcon from '@mui/icons-material/X'
import LinkIcon from '@mui/icons-material/Link'

export default function ShareBar() {
    const pathname = usePathname()
    const [url, setUrl] = useState('')

    useEffect(() => {
        setUrl(window.location.origin + pathname)
    }, [pathname])

    const copy = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(url)
        } catch { }
    }, [url])

    if (!url) {
        return null
    }

    const xShare = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`
    const liShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`

    return (
        <div className="fixed right-4 top-1/3 z-40 flex flex-col gap-3">
            <a className="glass rounded-2xl p-2 ring-1 ring-white/10 hover:shadow-glow" aria-label="Share on X" href={xShare} target="_blank" rel="noopener noreferrer">
                <XIcon fontSize="small" />
            </a>
            <a className="glass rounded-2xl p-2 ring-1 ring-white/10 hover:shadow-glow" aria-label="Share on LinkedIn" href={liShare} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon fontSize="small" />
            </a>
            <button className="glass rounded-2xl p-2 ring-1 ring-white/10 hover:shadow-glow" aria-label="Copy link" onClick={copy}>
                <LinkIcon fontSize="small" />
            </button>
        </div>
    )
} 