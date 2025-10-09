import "./globals.css"
import type { Metadata } from "next"
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import Link from "next/link"
import Image from "next/image"
import { ThemeProvider } from "next-themes"
import GitHubIcon from "@mui/icons-material/GitHub"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import XIcon from "@mui/icons-material/X"
import LanguageIcon from "@mui/icons-material/Language"
import SearchIcon from "@mui/icons-material/Search"
import ThemeToggle from "@/components/ThemeToggle"
import { absoluteUrl, siteUrl, websiteJsonLd } from "@/lib/seo"
import NewsletterForm from "@/components/newsletter/NewsletterForm"
import Header from "@/components/Header"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" })
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" })

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "NeuralEdge Lab — Blog",
        template: "%s — NeuralEdge Lab",
    },
    description: "NeuralEdge Lab — AI-automation & research studio. Premium, modern blog.",
    alternates: {
        canonical: absoluteUrl("/"),
        types: { "application/rss+xml": absoluteUrl("/feed.xml") },
    },
    icons: {
        icon: "/favicon.png",
    },
    openGraph: {
        title: "NeuralEdge Lab — Blog",
        description: "AI-automation & research studio — insights, engineering, and ops.",
        url: siteUrl,
        siteName: "NeuralEdge Lab",
        images: [
            { url: "/favicon.png", width: 512, height: 512, alt: "NeuralEdge" },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "NeuralEdge Lab — Blog",
        description: "AI-automation & research studio — insights, engineering, and ops.",
        images: ["/favicon.png"],
    },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="alternate" type="application/rss+xml" title="NeuralEdge Lab — RSS" href="/feed.xml" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }} />
            </head>
            <body className={`${inter.variable} ${space.variable} ${jet.variable} font-body bg-background text-textPrimary`}>
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
                    <div className="min-h-dvh flex flex-col">
                        <Header />
                        <main className="flex-1">{children}</main>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    )
}
