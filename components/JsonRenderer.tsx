import React from 'react'
import ReactMarkdown from 'react-markdown'
import type { ContentNode, Post } from '@/lib/types'
import Icon from '@/components/Icon'
import Image from 'next/image'
import Faq from './Faq'
import CodeBlock from './CodeBlock'
import InterlinkGroupExpand from './InterlinkGroupExpand'


// Helper function to parse markdown formatting
const parseMarkdown = (text: string): string => {
    return text
        .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:text-cyan-300 underline">$1</a>')
}

const DEFAULT_ICON_CLASS = 'text-sky-400 drop-shadow-[0_0_4px_#38bdf8]'
const DEFAULT_HEADING_CLASS = 'from-sky-300 to-cyan-400'

type ColorPreset = {
    key: string
    iconClass: string
    headingClass: string
}

const normalizePresetKey = (value?: string) => value?.trim().toLowerCase().replace(/[\s_]+/g, '-')

const buildPaletteLookup = (palette: ColorPreset[]) =>
    palette.reduce<Record<string, ColorPreset>>((acc, preset) => {
        acc[preset.key] = preset
        return acc
    }, {} as Record<string, ColorPreset>)

const selectPreset = (
    palette: ColorPreset[],
    lookup: Record<string, ColorPreset>,
    preferredKey: string | undefined,
    index: number
): ColorPreset | undefined => {
    const normalizedKey = normalizePresetKey(preferredKey)
    if (normalizedKey && lookup[normalizedKey]) {
        return lookup[normalizedKey]
    }
    if (palette.length === 0) {
        return undefined
    }
    return palette[index % palette.length]
}

const FEATURE_COLOR_PALETTE: ColorPreset[] = [
    { key: 'sunset', iconClass: 'text-orange-400 drop-shadow-[0_0_4px_#fb923c]', headingClass: 'from-orange-300 to-amber-400' },
    { key: 'aqua', iconClass: 'text-cyan-400 drop-shadow-[0_0_4px_#22d3ee]', headingClass: 'from-cyan-300 to-sky-400' },
    { key: 'rose', iconClass: 'text-rose-400 drop-shadow-[0_0_4px_#f43f5e]', headingClass: 'from-rose-300 to-pink-400' },
    { key: 'lime', iconClass: 'text-lime-400 drop-shadow-[0_0_4px_#84cc16]', headingClass: 'from-lime-300 to-green-400' },
    { key: 'violet', iconClass: 'text-violet-400 drop-shadow-[0_0_4px_#8b5cf6]', headingClass: 'from-violet-300 to-indigo-400' },
    { key: 'gold', iconClass: 'text-amber-400 drop-shadow-[0_0_4px_#fbbf24]', headingClass: 'from-amber-300 to-orange-400' },
    { key: 'teal', iconClass: 'text-teal-400 drop-shadow-[0_0_4px_#14b8a6]', headingClass: 'from-teal-300 to-emerald-400' },
    { key: 'blush', iconClass: 'text-pink-400 drop-shadow-[0_0_4px_#f472b6]', headingClass: 'from-pink-300 to-rose-400' },
    { key: 'cerulean', iconClass: 'text-blue-400 drop-shadow-[0_0_4px_#3b82f6]', headingClass: 'from-blue-300 to-sky-400' },
    { key: 'emerald', iconClass: 'text-emerald-400 drop-shadow-[0_0_4px_#34d399]', headingClass: 'from-emerald-300 to-green-400' }
]

const FEATURE_COLOR_LOOKUP = buildPaletteLookup(FEATURE_COLOR_PALETTE)

const ICONBAR_COLOR_PALETTE: ColorPreset[] = [
    { key: 'sunset-intense', iconClass: 'text-orange-500 drop-shadow-[0_0_6px_#f97316]', headingClass: 'from-orange-400 to-red-500' },
    { key: 'aqua-intense', iconClass: 'text-cyan-500 drop-shadow-[0_0_6px_#06b6d4]', headingClass: 'from-cyan-400 to-sky-500' },
    { key: 'magenta-intense', iconClass: 'text-fuchsia-500 drop-shadow-[0_0_6px_#d946ef]', headingClass: 'from-fuchsia-400 to-pink-500' },
    { key: 'lime-intense', iconClass: 'text-lime-500 drop-shadow-[0_0_6px_#84cc16]', headingClass: 'from-lime-400 to-green-500' },
    { key: 'violet-intense', iconClass: 'text-violet-500 drop-shadow-[0_0_6px_#8b5cf6]', headingClass: 'from-violet-400 to-indigo-500' },
    { key: 'amber-intense', iconClass: 'text-amber-500 drop-shadow-[0_0_6px_#f59e0b]', headingClass: 'from-amber-400 to-orange-500' },
    { key: 'teal-intense', iconClass: 'text-teal-500 drop-shadow-[0_0_6px_#14b8a6]', headingClass: 'from-teal-400 to-emerald-500' },
    { key: 'sky-intense', iconClass: 'text-sky-500 drop-shadow-[0_0_6px_#0ea5e9]', headingClass: 'from-sky-400 to-cyan-500' },
    { key: 'ruby-intense', iconClass: 'text-rose-500 drop-shadow-[0_0_6px_#f43f5e]', headingClass: 'from-rose-400 to-red-500' },
    { key: 'indigo-intense', iconClass: 'text-indigo-500 drop-shadow-[0_0_6px_#6366f1]', headingClass: 'from-indigo-400 to-blue-500' }
]

const ICONBAR_COLOR_LOOKUP = buildPaletteLookup(ICONBAR_COLOR_PALETTE)

type JsonRendererProps = {
    content: ContentNode[]
    interlinkedPosts?: Record<string, Post>
}

export default function JsonRenderer({ content, interlinkedPosts = {} }: JsonRendererProps) {
    return (
        <div className="prose max-w-none">
            {content.map((node, idx) => {
                switch (node.type) {
                    case 'heading': {
                        const Tag = (`h${node.level}` as unknown) as keyof JSX.IntrinsicElements
                        const id = slugify(node.text)
                        return (
                            <Tag key={idx} id={id} className="group scroll-mt-24">
                                <a href={`#${id}`} className="no-underline text-textPrimary" dangerouslySetInnerHTML={{ __html: parseMarkdown(node.text) }}></a>
                            </Tag>
                        )
                    }
                    case 'paragraph':
                        return (
                            <div key={idx}>
                                <ReactMarkdown
                                    components={{
                                        a: ({ node: _n, ...props }) => (
                                            <a {...props} target="_blank" rel="noopener noreferrer" />
                                        ),
                                    }}
                                >
                                    {node.text}
                                </ReactMarkdown>
                            </div>
                        )
                    case 'divider':
                        return (
                            <hr
                                key={idx}
                                className="my-8 h-px border-0 bg-gradient-to-r from-transparent via-[#7c4ec7] to-transparent"
                            />
                        )
                    case 'callout': {
                        const calloutStyles = {
                            tip: {
                                icon: 'tip',
                                label: 'TIP',
                                className: 'text-emerald-400',
                                bgClassName: 'bg-black',
                                borderClassName: 'ring-emerald-500/20',
                                gradient: 'from-emerald-300 to-green-400',
                                glow: 'drop-shadow-[0_0_2px_#4ade80]',
                            },
                            note: {
                                icon: 'note',
                                label: 'NOTE',
                                className: 'text-sky-400',
                                bgClassName: 'bg-black',
                                borderClassName: 'ring-sky-500/20',
                                gradient: 'from-sky-300 to-blue-400',
                                glow: 'drop-shadow-[0_0_2px_#60a5fa]',
                            },
                            warn: {
                                icon: 'warn',
                                label: 'WARNING',
                                className: 'text-amber-400',
                                bgClassName: 'bg-black',
                                borderClassName: 'ring-amber-500/20',
                                gradient: 'from-amber-300 to-orange-400',
                                glow: 'drop-shadow-[0_0_2px_#facc15]',
                            },
                            info: {
                                icon: 'info',
                                label: 'INFO',
                                className: 'text-violet-400',
                                bgClassName: 'bg-black',
                                borderClassName: 'ring-violet-500/20',
                                gradient: 'from-violet-300 to-purple-400',
                                glow: 'drop-shadow-[0_0_2px_#a78bfa]',
                            },
                        }
                        const style = calloutStyles[node.calloutType]

                        return (
                            <div key={idx} className={`my-8 rounded-xl border ${style.borderClassName}`} style={{ background: 'rgba(0, 0, 0, 0.2)' }}>
                                <div className={`flex items-center gap-3 px-4 py-3 ${style.className}`}>
                                    <Icon name={style.icon} fontSize="small" />
                                    <div className={`font-heading text-sm font-bold bg-gradient-to-r bg-clip-text text-transparent ${style.gradient} ${style.glow}`}>{style.label}</div>
                                </div>
                                <div className="px-4 pb-4">
                                    <p className="m-0 text-base text-textSecondary" dangerouslySetInnerHTML={{ __html: parseMarkdown(node.text) }}></p>
                                </div>
                            </div>
                        )
                    }
                    case 'image':
                        return (
                            <figure key={idx} className="my-6">
                                <img src={node.src} alt={node.alt || ''} className="mx-auto rounded-2xl" />
                                {node.caption && (
                                    <figcaption className="mt-2 text-center text-xs text-textSecondary" dangerouslySetInnerHTML={{ __html: parseMarkdown(node.caption) }}>
                                    </figcaption>
                                )}
                            </figure>
                        )
                    case 'code':
                        return (
                            <div key={idx} className="my-6 rounded-2xl ring-1 ring-white/10 bg-black overflow-hidden">
                                <CodeBlock language={node.language} code={node.code} />
                            </div>
                        )
                    case 'quote':
                        return (
                            <blockquote key={idx} className="my-8 border-l-4 border-[#7c4ec7] pl-6">
                                <p className="text-lg text-textPrimary leading-relaxed">
                                    <span dangerouslySetInnerHTML={{ __html: parseMarkdown(`"${node.text}"`) }}></span>
                                    <cite className="ml-4 not-italic text-[#7c4ec7]">â€” {node.cite}</cite>
                                </p>
                            </blockquote>
                        )
                    case 'list':
                        return node.ordered ? (
                            <ol key={idx} className="my-4 ml-6 list-decimal space-y-2">
                                {node.items.map((it, i) => (
                                    <li key={i} dangerouslySetInnerHTML={{ __html: parseMarkdown(it) }}></li>
                                ))}
                            </ol>
                        ) : (
                            <ul key={idx} className="my-4 ml-6 list-disc space-y-2">
                                {node.items.map((it, i) => (
                                    <li key={i} dangerouslySetInnerHTML={{ __html: parseMarkdown(it) }}></li>
                                ))}
                            </ul>
                        )
                    case 'featuresGrid': {
                        return (
                            <div key={idx} className="my-10 flex flex-wrap justify-center gap-6">
                                {node.items.map((it, i) => {
                                    const preset = selectPreset(FEATURE_COLOR_PALETTE, FEATURE_COLOR_LOOKUP, it.color, i)
                                    const iconClass = preset?.iconClass ?? DEFAULT_ICON_CLASS
                                    const headingClass = preset?.headingClass ?? DEFAULT_HEADING_CLASS

                                    return (
                                        <div
                                            key={i}
                                            className="basis-[min(20rem,100%)] lg:basis-[22rem] rounded-2xl bg-token-surface p-6 border border-white/10"
                                        >
                                            <div className="mb-4 flex items-center gap-4">
                                                <Icon
                                                    name={it.icon}
                                                    className={`h-10 w-10 flex-shrink-0 ${iconClass}`}
                                                />
                                                <h3
                                                    className={`m-0 bg-gradient-to-r bg-clip-text text-xl font-bold text-transparent leading-tight ${headingClass}`}
                                                >
                                                    {it.title}
                                                </h3>
                                            </div>
                                            <p className="text-textSecondary leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(it.text) }}></p>
                                        </div>
                                    )
                                })}
                            </div>
                        )
                    }
                    case 'iconBar': {
                        return (
                            <div key={idx} className="my-10 flex flex-wrap justify-center gap-8 text-center">
                                {node.items.map((it, i) => {
                                    const preset = selectPreset(ICONBAR_COLOR_PALETTE, ICONBAR_COLOR_LOOKUP, it.color, i)
                                    const iconClass = preset?.iconClass ?? DEFAULT_ICON_CLASS
                                    const headingClass = preset?.headingClass ?? DEFAULT_HEADING_CLASS

                                    return (
                                        <div key={i} className="basis-[min(14rem,100%)] md:basis-[18rem] lg:basis-[20rem]">
                                            <Icon
                                                name={it.icon}
                                                className={`mx-auto h-12 w-12 ${iconClass}`}
                                            />
                                            <h4
                                                className={`mt-4 font-bold text-lg bg-gradient-to-r bg-clip-text text-transparent ${headingClass}`}
                                            >
                                                {it.title}
                                            </h4>
                                            <p className="mt-2 text-base text-textSecondary leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(it.text) }}></p>
                                        </div>
                                    )
                                })}
                            </div>
                        )
                    }
                    case 'statsList': {
                        const statsColors = [
                            { bg: 'bg-gradient-to-br from-emerald-400 to-green-600', glow: 'shadow-[0_0_10px_rgba(52,211,153,0.3)]' },
                            { bg: 'bg-gradient-to-br from-cyan-400 to-sky-600', glow: 'shadow-[0_0_10px_rgba(34,211,238,0.3)]' },
                            { bg: 'bg-gradient-to-br from-blue-400 to-indigo-600', glow: 'shadow-[0_0_10px_rgba(96,165,250,0.3)]' },
                            { bg: 'bg-gradient-to-br from-purple-400 to-violet-600', glow: 'shadow-[0_0_10px_rgba(168,85,247,0.3)]' },
                            { bg: 'bg-gradient-to-br from-pink-400 to-rose-600', glow: 'shadow-[0_0_10px_rgba(244,114,182,0.3)]' },
                            { bg: 'bg-gradient-to-br from-orange-400 to-red-600', glow: 'shadow-[0_0_10px_rgba(251,146,60,0.3)]' },
                            { bg: 'bg-gradient-to-br from-yellow-400 to-amber-600', glow: 'shadow-[0_0_10px_rgba(250,204,21,0.3)]' },
                            { bg: 'bg-gradient-to-br from-teal-400 to-cyan-600', glow: 'shadow-[0_0_10px_rgba(45,212,191,0.3)]' },
                            { bg: 'bg-gradient-to-br from-indigo-400 to-purple-600', glow: 'shadow-[0_0_10px_rgba(129,140,248,0.3)]' },
                            { bg: 'bg-gradient-to-br from-red-400 to-pink-600', glow: 'shadow-[0_0_10px_rgba(248,113,113,0.3)]' },
                            { bg: 'bg-gradient-to-br from-lime-400 to-green-600', glow: 'shadow-[0_0_10px_rgba(163,230,53,0.3)]' },
                            { bg: 'bg-gradient-to-br from-sky-400 to-blue-600', glow: 'shadow-[0_0_10px_rgba(56,189,248,0.3)]' },
                            { bg: 'bg-gradient-to-br from-violet-400 to-purple-600', glow: 'shadow-[0_0_10px_rgba(139,92,246,0.3)]' },
                            { bg: 'bg-gradient-to-br from-rose-400 to-pink-600', glow: 'shadow-[0_0_10px_rgba(251,113,133,0.3)]' },
                            { bg: 'bg-gradient-to-br from-amber-400 to-yellow-600', glow: 'shadow-[0_0_10px_rgba(251,191,36,0.3)]' },
                        ]
                        return (
                            <section key={idx} className="my-8">
                                {node.heading && <h2 className="font-heading text-xl bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">{node.heading}</h2>}
                                <div className="mt-3 divide-y divide-white/10">
                                    {node.items.map((it, i) => {
                                        const style = statsColors[i % statsColors.length]
                                        return (
                                            <div key={i} className="flex items-center gap-4 py-3">
                                                <div
                                                    className={`relative grid place-items-center rounded-full px-4 py-2 flex-shrink-0 ${style.bg} ${style.glow}`}
                                                >
                                                    <div className="text-base font-bold text-black">
                                                        {it.value}
                                                    </div>
                                                </div>
                                                <div className="text-base text-token-secondary font-medium flex-1 min-w-0 overflow-hidden text-ellipsis" dangerouslySetInnerHTML={{ __html: parseMarkdown(it.text) }}></div>
                                            </div>
                                        )
                                    })}
                                </div>
                                {node.caption && (
                                    <p className="mt-3 text-[11px] text-textSecondary/90">{node.caption}</p>
                                )}
                            </section>
                        )
                    }
                    case 'table': {
                        return (
                            <table key={idx} className="w-full text-left border-collapse my-6 rounded-lg overflow-hidden">
                                <thead className="bg-gradient-to-r from-cyan-400 to-purple-500">
                                    <tr>
                                        {node.headers.map((header, hIdx) => (
                                            <th key={hIdx} className={`px-4 py-3 text-lg font-black text-black border border-cyan-400 ${hIdx === 0 ? 'rounded-tl-lg' : ''} ${hIdx === node.headers.length - 1 ? 'rounded-tr-lg' : ''}`} style={{ fontWeight: 900, textShadow: '0.5px 0.5px 0px rgba(0,0,0,0.3)', borderImage: 'linear-gradient(90deg, #22d3ee, #a855f7, #ec4899, #f59e0b, #10b981) 1', boxShadow: '0 0 5px rgba(34, 211, 238, 0.4), 0 0 5px rgba(168, 85, 247, 0.4), 0 0 5px rgba(236, 72, 153, 0.4), 0 0 5px rgba(245, 158, 11, 0.4), 0 0 5px rgba(16, 185, 129, 0.4)' }} dangerouslySetInnerHTML={{ __html: parseMarkdown(header) }}>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {node.rows.map((row, rIdx) => (
                                        <tr
                                            key={rIdx}
                                            className={
                                                (rIdx + 1) % 2 === 0
                                                    ? 'bg-gradient-to-r from-white/10 to-white/5'
                                                    : ''
                                            }
                                        >
                                            {row.map((cell, cIdx) => (
                                                <td key={cIdx} className={`px-4 py-3 text-textSecondary border border-cyan-400/50 ${rIdx === node.rows.length - 1 && cIdx === 0 ? 'rounded-bl-lg' : ''} ${rIdx === node.rows.length - 1 && cIdx === row.length - 1 ? 'rounded-br-lg' : ''}`} style={{ borderImage: 'linear-gradient(90deg, rgba(34, 211, 238, 0.5), rgba(168, 85, 247, 0.5), rgba(236, 72, 153, 0.5), rgba(245, 158, 11, 0.5), rgba(16, 185, 129, 0.5)) 1', boxShadow: '0 0 3px rgba(34, 211, 238, 0.3), 0 0 3px rgba(168, 85, 247, 0.3), 0 0 3px rgba(236, 72, 153, 0.3), 0 0 3px rgba(245, 158, 11, 0.3), 0 0 3px rgba(16, 185, 129, 0.3)' }} dangerouslySetInnerHTML={{ __html: parseMarkdown(cell) }}>
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )
                    }
                    case 'processSteps': {
                        // Predefined colors for process steps - 15 unique colors
                        const stepColors = [
                            { gradient: 'bg-gradient-to-r from-yellow-400 to-orange-500', border: 'border-yellow-400/30', glow: 'shadow-[0_0_8px_rgba(250,204,21,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-cyan-400 to-blue-500', border: 'border-cyan-400/30', glow: 'shadow-[0_0_8px_rgba(34,211,238,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-green-400 to-lime-500', border: 'border-green-400/30', glow: 'shadow-[0_0_8px_rgba(74,222,128,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-pink-400 to-purple-500', border: 'border-pink-400/30', glow: 'shadow-[0_0_8px_rgba(244,114,182,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-indigo-400 to-purple-500', border: 'border-indigo-400/30', glow: 'shadow-[0_0_8px_rgba(129,140,248,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-red-400 to-pink-500', border: 'border-red-400/30', glow: 'shadow-[0_0_8px_rgba(248,113,113,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-emerald-400 to-teal-500', border: 'border-emerald-400/30', glow: 'shadow-[0_0_8px_rgba(52,211,153,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-violet-400 to-purple-500', border: 'border-violet-400/30', glow: 'shadow-[0_0_8px_rgba(139,92,246,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-amber-400 to-yellow-500', border: 'border-amber-400/30', glow: 'shadow-[0_0_8px_rgba(251,191,36,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-rose-400 to-pink-500', border: 'border-rose-400/30', glow: 'shadow-[0_0_8px_rgba(251,113,133,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(251,113,133,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-sky-400 to-blue-500', border: 'border-sky-400/30', glow: 'shadow-[0_0_8px_rgba(56,189,248,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-lime-400 to-green-500', border: 'border-lime-400/30', glow: 'shadow-[0_0_8px_rgba(163,230,53,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(163,230,53,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-orange-400 to-red-500', border: 'border-orange-400/30', glow: 'shadow-[0_0_8px_rgba(251,146,60,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-teal-400 to-cyan-500', border: 'border-teal-400/30', glow: 'shadow-[0_0_8px_rgba(45,212,191,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]' },
                            { gradient: 'bg-gradient-to-r from-purple-400 to-violet-500', border: 'border-purple-400/30', glow: 'shadow-[0_0_8px_rgba(168,85,247,0.35)]', textGlow: 'drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' },
                        ]

                        return (
                            <div key={idx} className="my-10">
                                <div className="relative border-l border-gray-200 dark:border-gray-700">
                                    {node.items.map((item, i) => {
                                        const colorStyle = stepColors[i % stepColors.length]
                                        return (
                                            <div
                                                key={i}
                                                className={`ml-6 ${i !== node.items.length - 1 ? 'mb-10' : ''}`} // âœ… no line below last item
                                            >
                                                {/* Circle Number */}
                                                <span className={`absolute flex items-center justify-center w-6 h-6 rounded-full bg-black text-sm font-bold -left-3 border-2 ${colorStyle.border} ${colorStyle.glow} bg-gradient-to-r bg-clip-text text-transparent ${colorStyle.gradient} ${colorStyle.textGlow}`}>
                                                    {i + 1}
                                                </span>

                                                {/* Step Title */}
                                                <h3 className={`font-heading text-lg font-bold bg-gradient-to-r bg-clip-text text-transparent ${colorStyle.gradient} ${colorStyle.textGlow}`}>
                                                    {item.title}
                                                </h3>

                                                {/* Step Text */}
                                                <p className="text-textSecondary leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(item.text) }}></p>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    }
                    case 'ctaBlock': {
                        return (
                            <div key={idx} className="my-16 overflow-hidden rounded-2xl border border-white/10 bg-surface">
                                <div className="relative p-10 sm:p-12">
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />
                                    <div className="relative">
                                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-textPrimary mb-4" dangerouslySetInnerHTML={{ __html: parseMarkdown(node.heading) }}></h3>
                                        <p className="text-base sm:text-lg text-textSecondary leading-relaxed mb-8 max-w-3xl" dangerouslySetInnerHTML={{ __html: parseMarkdown(node.text) }}></p>
                                        <a
                                            href="/contact"
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-cyan-600/30 transition-all duration-300 hover:bg-cyan-700 hover:shadow-xl hover:shadow-cyan-600/40 hover:-translate-y-0.5"
                                        >
                                            {node.buttonText}
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                    case 'button': {
                        return (
                            <div key={idx} className="my-12 text-center">
                                <a
                                    href={node.link ?? '#'}
                                    className="inline-flex items-center justify-center rounded-full bg-primaryGradient px-8 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:opacity-90"
                                >
                                    {node.text}
                                </a>
                            </div>
                        )
                    }
                    case 'interlink': {
                        const linked = interlinkedPosts[node.slug]
                        return (
                            <div key={idx} className="my-10 rounded-3xl border border-white/10 bg-token-surface p-6">
                                <p className="text-textSecondary">{node.text}</p>
                                {linked ? (
                                    <a href={`/blog/${linked.slug}`} className="mt-4 inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                                        Continue reading &rarr;
                                    </a>
                                ) : null}
                            </div>
                        )
                    }
                    case 'faq': {
                        return <Faq key={idx} items={node.items} />
                    }
                    case 'interlinkGroup': {
                        const posts = node.items
                            .map((item) => interlinkedPosts[item.slug])
                            .filter(Boolean) as Post[]
                        if (posts.length === 0) return <span key={idx} />
                        return <InterlinkGroupExpand key={idx} posts={posts} />
                    }
                    default:
                        return <span key={idx} />
                }
            })}
        </div>
    )
}

function slugify(text: string) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
} 





