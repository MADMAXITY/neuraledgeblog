import { MetadataRoute } from 'next'
import { readAllPosts } from '@/lib/posts'
import { absoluteUrl } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await readAllPosts()
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: new Date() },
    { url: absoluteUrl('/blog'), lastModified: new Date() },
  ]
  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.date),
  }))
  return [...staticRoutes, ...postRoutes]
} 
