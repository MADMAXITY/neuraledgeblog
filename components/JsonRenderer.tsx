import React from 'react'
import ReactMarkdown from 'react-markdown'
import type { ContentNode } from '@/lib/posts'
import Icon from '@/components/Icon'

export default function JsonRenderer({ content }: { content: ContentNode[] }) {
  return (
    <div className="prose max-w-none">
      {content.map((node, idx) => {
        switch (node.type) {
          case 'heading': {
            const Tag = (`h${node.level}` as unknown) as keyof JSX.IntrinsicElements
            const id = slugify(node.text)
            return (
              <Tag key={idx} id={id} className="group scroll-mt-24">
                <a href={`#${id}`} className="no-underline text-textPrimary">
                  {node.text}
                </a>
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
                className="my-8 h-px border-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            )
          case 'callout':
            return (
              <div
                key={idx}
                className={`my-6 rounded-2xl p-4 ring-1 ring-white/10 bg-white/5 ${
                  node.calloutType === 'tip'
                    ? 'border-l-4 border-l-emerald-400/70'
                    : node.calloutType === 'note'
                    ? 'border-l-4 border-l-sky-400/70'
                    : node.calloutType === 'warn'
                    ? 'border-l-4 border-l-amber-400/70'
                    : 'border-l-4 border-l-violet-400/70'
                }`}
              >
                <p className="m-0 text-sm text-textSecondary">{node.text}</p>
              </div>
            )
          case 'image':
            return (
              <figure key={idx} className="my-6">
                <img src={node.src} alt={node.alt || ''} className="mx-auto rounded-2xl" />
                {node.caption && (
                  <figcaption className="mt-2 text-center text-xs text-textSecondary">
                    {node.caption}
                  </figcaption>
                )}
              </figure>
            )
          case 'code':
            return (
              <pre key={idx} className="my-6 rounded-2xl bg-black/50 p-4 overflow-x-auto">
                <code className="font-mono text-xs text-textPrimary">{node.code}</code>
              </pre>
            )
          case 'quote':
            return (
              <blockquote key={idx} className="my-6 border-l-4 border-white/20 pl-4 text-textSecondary">
                {node.text}
              </blockquote>
            )
          case 'list':
            return node.ordered ? (
              <ol key={idx} className="my-4 ml-6 list-decimal">
                {node.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ol>
            ) : (
              <ul key={idx} className="my-4 ml-6 list-disc">
                {node.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            )
          case 'featuresGrid': {
            return (
              <div key={idx} className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {node.items.map((it, i) => (
                  <div key={i} className="rounded-2xl ring-1 ring-white/10 bg-white/5 p-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                        <Icon name={it.icon} fontSize="small" />
                      </span>
                      <div>
                        <div className="font-heading text-base text-textPrimary">{it.title}</div>
                        <div className="mt-1 text-sm text-textSecondary">{it.text}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          }
          case 'iconBar': {
            return (
              <div key={idx} className="my-10 grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
                {node.items.map((it, i) => (
                  <div key={i} className="px-4">
                    <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/15">
                      <Icon name={it.icon} />
                    </div>
                    <div className="font-heading text-lg">{it.title}</div>
                    <div className="mt-2 text-sm text-textSecondary">{it.text}</div>
                  </div>
                ))}
              </div>
            )
          }
          case 'statsList': {
            return (
              <section key={idx} className="my-8">
                {node.heading && <h2 className="font-heading text-xl">{node.heading}</h2>}
                <div className="mt-3 divide-y divide-white/10">
                  {node.items.map((it, i) => (
                    <div key={i} className="flex items-center gap-4 py-3">
                      <div className="relative grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 bg-white/5">
                        <div className="text-sm font-semibold text-textPrimary/80">{it.value}</div>
                      </div>
                      <div className="text-sm text-textSecondary">{it.text}</div>
                    </div>
                  ))}
                </div>
                {node.caption && (
                  <p className="mt-3 text-[11px] text-textSecondary/90">{node.caption}</p>
                )}
              </section>
            )
          }
          default:
            return null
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