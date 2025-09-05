import './globals.css'
import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import Link from 'next/link'
import Image from 'next/image'
import { ThemeProvider } from 'next-themes'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import XIcon from '@mui/icons-material/X'
import LanguageIcon from '@mui/icons-material/Language'
import ThemeToggle from '@/components/ThemeToggle'
import { absoluteUrl, siteUrl, websiteJsonLd } from '@/lib/seo'
import NewsletterForm from '@/components/newsletter/NewsletterForm'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' })
const jet = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NeuralEdge Lab — Blog',
    template: '%s · NeuralEdge Lab',
  },
  description: 'NeuralEdge Lab — AI-automation & research studio. Premium, modern blog.',
  alternates: {
    canonical: absoluteUrl('/'),
    types: { 'application/rss+xml': absoluteUrl('/feed.xml') },
  },
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    title: 'NeuralEdge Lab — Blog',
    description: 'AI-automation & research studio — insights, engineering, and ops.',
    url: siteUrl,
    siteName: 'NeuralEdge Lab',
    images: [
      { url: '/favicon.png', width: 512, height: 512, alt: 'NeuralEdge' },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuralEdge Lab — Blog',
    description: 'AI-automation & research studio — insights, engineering, and ops.',
    images: ['/favicon.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" title="NeuralEdge Lab — RSS" href="/feed.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </head>
      <body className={`${inter.variable} ${space.variable} ${jet.variable} font-body bg-background text-textPrimary`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="min-h-dvh flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur">
      <div className="h-[1px] w-full bg-gradient-to-r from-[#7F1DFF]/40 via-transparent to-[#FF0080]/40" />
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="NeuralEdge Lab" width={160} height={40} priority className="rounded-md invert dark:invert-0" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-textSecondary">
          <Link className="hover:text-textPrimary transition" href="/blog">Blog</Link>
          <Link className="hover:text-textPrimary transition" href="/about">About</Link>
          <Link className="hover:text-textPrimary transition" href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-1 gap-8 md:grid-cols-3 items-start">
        <div className="md:col-span-2">
          <h3 className="font-heading text-lg">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#7F1DFF] to-[#FF0080]">Get templates & insights</span>
          </h3>
          <p className="mt-1 text-sm text-textSecondary">Monthly AI automation templates, patterns, and production notes. Free.</p>
          <div className="mt-4 max-w-md"><NewsletterForm /></div>
        </div>
        <div className="flex md:justify-end items-center gap-4 text-textSecondary">
          <a aria-label="Main site" className="hover:text-textPrimary" href="https://neuraledge.live" target="_blank" rel="noopener noreferrer"><LanguageIcon fontSize="small" /></a>
          <a aria-label="X" className="hover:text-textPrimary" href="https://x.com/neuraledgelab" target="_blank" rel="noopener noreferrer"><XIcon fontSize="small" /></a>
          <a aria-label="GitHub" className="hover:text-textPrimary" href="#"><GitHubIcon fontSize="small" /></a>
          <a aria-label="LinkedIn" className="hover:text-textPrimary" href="#"><LinkedInIcon fontSize="small" /></a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-10 text-xs text-textSecondary">© {new Date().getFullYear()} NeuralEdge Lab</div>
    </footer>
  )
} 