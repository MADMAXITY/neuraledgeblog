import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/seo'
import Link from 'next/link'
import Image from 'next/image'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
    title: 'About',
    description: 'About NeuralEdge Lab — AI-automation & research studio.',
}

export default function AboutPage() {
    return (
        <>
            <div className="mx-auto max-w-3xl px-6 py-12">
                <h1 className="font-heading text-3xl">About NeuralEdge Lab</h1>
                <p className="mt-3 text-textSecondary">
                    NeuralEdge Lab is an AI-automation & research studio. We help teams ship automation that is
                    safe, measurable, and production-ready.
                </p>
                <div className="mt-6 space-y-3 text-textSecondary">
                    <p>What we cover in this blog:</p>
                    <ul className="list-disc ml-6">
                        <li>Engineering patterns for AI features</li>
                        <li>Automation runbooks and playbooks</li>
                        <li>Observability, guardrails, and evaluation</li>
                    </ul>
                </div>
            </div>
            <Footer />
        </>
    )
} 