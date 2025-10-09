import { readAllPosts } from '@/lib/posts'
import { siteUrl } from '@/lib/seo'

export async function GET() {
  const posts = await readAllPosts()
  const items = posts
    .map(
      (p) => `
    <item>
      <title><![CDATA[${escapeXml(p.title)}]]></title>
      <link>${siteUrl}/blog/${p.slug}</link>
      <guid>${siteUrl}/blog/${p.slug}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description><![CDATA[${escapeXml(p.summary)}]]></description>
    </item>`
    )
    .join('\n')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>NeuralEdge Lab — Blog</title>
    <link>${siteUrl}</link>
    <description>AI-automation & research studio</description>
    ${items}
  </channel>
</rss>`

  return new Response(rss, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}

function escapeXml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
} 
