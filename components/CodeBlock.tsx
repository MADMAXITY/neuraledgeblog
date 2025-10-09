"use client"

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { coldarkDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function CodeBlock({ language, code }: { language?: string; code: string }) {
    return (
        <SyntaxHighlighter
            language={language || 'text'}
            style={coldarkDark}
            customStyle={{ background: 'transparent', margin: 0, padding: '1rem' }}
        >
            {code}
        </SyntaxHighlighter>
    )
}
