"use client"
import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import Icon from '@/components/Icon'

function FaqItem({ q, a }: { q: string; a: string }) {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className="border-b border-white/10 dark:border-white/10 light:border-black/10">
            <button
                className="flex w-full items-center justify-between py-4 text-left font-heading text-lg text-textPrimary hover:text-cyan-500 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{q}</span>
                <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <Icon name="arrow" />
                </span>
            </button>
            <div
                className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="pb-4 text-textSecondary">
                        <ReactMarkdown
                            components={{
                                a: ({ node: _n, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
                            }}
                        >
                            {a}
                        </ReactMarkdown>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Faq({ items }: { items: Array<{ q: string; a: string }> }) {
    return (
        <div className="my-12">
            {items.map((item, i) => (
                <FaqItem key={i} q={item.q} a={item.a} />
            ))}
        </div>
    )
}
