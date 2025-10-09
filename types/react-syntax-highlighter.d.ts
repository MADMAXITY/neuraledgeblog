declare module 'react-syntax-highlighter' {
  import * as React from 'react'

  export interface SyntaxHighlighterProps {
    language?: string
    style?: any
    children?: React.ReactNode
    showLineNumbers?: boolean
    customStyle?: React.CSSProperties
    wrapLines?: boolean
    lineNumberStyle?: React.CSSProperties | ((lineNumber: number) => React.CSSProperties)
    [key: string]: any
  }

  export class SyntaxHighlighter extends React.Component<SyntaxHighlighterProps> {}
  export const Prism: React.ComponentType<SyntaxHighlighterProps>
}

declare module 'react-syntax-highlighter/dist/esm/styles/prism' {
  export const coldarkDark: any
  const styles: Record<string, any>
  export default styles
}
