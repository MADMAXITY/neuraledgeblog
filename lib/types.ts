export type ContentNode =
    | { type: 'heading'; level: 1 | 2 | 3; text: string }
    | { type: 'paragraph'; text: string }
    | { type: 'divider' }
    | { type: 'callout'; calloutType: 'tip' | 'note' | 'warn' | 'info'; text: string }
    | { type: 'image'; src: string; alt?: string; caption?: string }
    | { type: 'code'; language?: string; code: string }
    | { type: 'quote'; text: string; cite: string }
    | { type: 'list'; ordered?: boolean; items: string[] }
    | {
        type: 'featuresGrid'
        items: Array<{ icon?: string; color?: string; title: string; text: string }>
    }
    | {
        type: 'iconBar'
        items: Array<{ icon?: string; color?: string; title: string; text: string }>
    }
    | {
        type: 'statsList'
        heading?: string
        caption?: string
        items: Array<{ value: string; text: string }>
    }
    | {
        type: 'processSteps'
        items: Array<{ step: string; title: string; text: string }>
    }
    | {
        type: 'ctaBlock'
        heading: string
        text: string
        buttonText: string
        buttonLink: string
    }
    | {
        type: 'faq'
        items: Array<{ q: string; a: string }>
    }
    | {
        type: 'interlinkGroup'
        items: Array<{ slug: string }>
    }
    | {
        type: 'interlink'
        slug: string
        text: string
    }
    | {
        type: 'button'
        text: string
        link: string
    }
    | { type: 'table'; headers: string[]; rows: string[][] }

export type Post = {
    id?: string
    slug: string
    title: string
    date: string
    tags: string[]
    summary: string
    cover?: string
    content: ContentNode[]
    readingTimeMinutes?: number
    createdAt?: string
    updatedAt?: string
}
