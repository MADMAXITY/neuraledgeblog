export const siteUrl: string = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

export function absoluteUrl(pathname: string): string {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${siteUrl}${path}`
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NeuralEdge Lab',
    url: siteUrl,
  }
}

export function blogJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: absoluteUrl('/blog'),
    name: 'NeuralEdge Lab — Blog',
    description: 'AI-automation & research studio — insights, engineering, and ops.',
  }
}

export function articleJsonLd(opts: {
  slug: string
  title: string
  description: string
  date: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(`/blog/${opts.slug}`),
    datePublished: opts.date,
    dateModified: opts.date,
    image: opts.image ? [absoluteUrl(opts.image)] : undefined,
    publisher: {
      '@type': 'Organization',
      name: 'NeuralEdge Lab',
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/favicon.png'),
      },
    },
  }
} 