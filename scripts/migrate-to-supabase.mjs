import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { promises as fs } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
config({ path: path.join(root, '.env.local') })

const requiredEnv = ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_BUCKET']
const missing = requiredEnv.filter((key) => !process.env[key])
if (missing.length > 0) {
    console.error(`Missing environment variables: ${missing.join(', ')}`)
    process.exit(1)
}

const SUPABASE_URL = process.env.SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const SUPABASE_BUCKET = process.env.SUPABASE_BUCKET
const PUBLIC_BASE_URL = `${SUPABASE_URL}/storage/v1/object/public/${SUPABASE_BUCKET}`

const CONTENT_DIR = path.join(root, 'content')
const PUBLIC_DIR = path.join(root, 'public')

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
})

const MIME_MAP = new Map([
    ['.png', 'image/png'],
    ['.jpg', 'image/jpeg'],
    ['.jpeg', 'image/jpeg'],
    ['.webp', 'image/webp'],
    ['.gif', 'image/gif'],
    ['.svg', 'image/svg+xml'],
])

async function fileExists(filePath) {
    try {
        const stats = await fs.stat(filePath)
        return stats.isFile()
    } catch {
        return false
    }
}

function ensureLeadingSlash(value) {
    if (!value) return value
    return value.startsWith('/') ? value : `/${value}`
}

function toStoragePath(assetPath) {
    const trimmed = ensureLeadingSlash(assetPath).replace(/^\//, '')
    if (trimmed.startsWith('images/posts/')) {
        return trimmed.replace(/^images\/posts\//, 'posts/')
    }
    return trimmed
}

function buildPublicUrl(storagePath) {
    const encoded = storagePath.split('/').map(encodeURIComponent).join('/')
    return `${PUBLIC_BASE_URL}/${encoded}`
}

function collectImageSources(content, acc) {
    if (!Array.isArray(content)) return
    for (const node of content) {
        if (!node || typeof node !== 'object') continue
        if (node.type === 'image' && node.src) {
            acc.add(node.src)
        }
    }
}

function wordCount(text = '') {
    if (!text) return 0
    return String(text).trim().split(/\s+/).filter(Boolean).length
}

function computeReadingTime({ title, summary, content }) {
    let total = wordCount(title) + wordCount(summary)

    for (const node of content) {
        switch (node.type) {
            case 'heading':
            case 'paragraph':
            case 'callout':
                total += wordCount(node.text)
                break
            case 'quote':
                total += wordCount(node.text) + wordCount(node.cite)
                break
            case 'list':
                total += wordCount((node.items || []).join(' '))
                break
            case 'featuresGrid':
            case 'iconBar':
                for (const item of node.items || []) {
                    total += wordCount(item.title) + wordCount(item.text)
                }
                break
            case 'statsList':
                total += wordCount(node.heading) + wordCount(node.caption)
                for (const item of node.items || []) {
                    total += wordCount(item.text)
                }
                break
            case 'processSteps':
                for (const item of node.items || []) {
                    total += wordCount(item.step) + wordCount(item.title) + wordCount(item.text)
                }
                break
            case 'ctaBlock':
                total += wordCount(node.heading) + wordCount(node.text) + wordCount(node.buttonText)
                break
            case 'faq':
                for (const item of node.items || []) {
                    total += wordCount(item.q) + wordCount(item.a)
                }
                break
            case 'table':
                total += wordCount((node.headers || []).join(' '))
                for (const row of node.rows || []) {
                    total += wordCount((row || []).join(' '))
                }
                break
            default:
                break
        }
    }

    const wordsPerMinute = 220
    return Math.max(1, Math.ceil(total / wordsPerMinute))
}

async function uploadAsset(originalPath, absolutePath) {
    const storagePath = toStoragePath(originalPath)
    const buffer = await fs.readFile(absolutePath)
    const mimeType = MIME_MAP.get(path.extname(absolutePath).toLowerCase()) ?? 'application/octet-stream'
    const { error } = await supabase.storage
        .from(SUPABASE_BUCKET)
        .upload(storagePath, buffer, { upsert: true, contentType: mimeType })
    if (error) {
        throw new Error(`Failed to upload ${originalPath}: ${error.message}`)
    }
    return buildPublicUrl(storagePath)
}

async function migratePost(fileName) {
    const filePath = path.join(CONTENT_DIR, fileName)
    const raw = await fs.readFile(filePath, 'utf8')
    const post = JSON.parse(raw)

    if (!post.slug) {
        console.warn(`Skipping ${fileName} (missing slug)`)
        return
    }

    const assetMap = new Map()
    const assetPaths = new Set()

    if (post.cover) {
        assetPaths.add(post.cover)
    }
    collectImageSources(post.content, assetPaths)

    for (const asset of assetPaths) {
        const normalized = ensureLeadingSlash(asset)
        const relative = normalized.replace(/^\//, '')
        const absolutePath = path.join(PUBLIC_DIR, relative)
        const exists = await fileExists(absolutePath)
        if (!exists) {
            console.warn(`[warn] Missing asset for ${post.slug}: ${normalized}`)
            continue
        }
        const publicUrl = await uploadAsset(normalized, absolutePath)
        assetMap.set(normalized, publicUrl)
    }

    if (post.cover) {
        const normalizedCover = ensureLeadingSlash(post.cover)
        if (assetMap.has(normalizedCover)) {
            post.cover = assetMap.get(normalizedCover)
        } else {
            post.cover = null
        }
    }

    if (Array.isArray(post.content)) {
        post.content = post.content.map((node) => {
            if (node && node.type === 'image' && node.src) {
                const normalizedSrc = ensureLeadingSlash(node.src)
                if (assetMap.has(normalizedSrc)) {
                    return { ...node, src: assetMap.get(normalizedSrc) }
                }
            }
            return node
        })
    }

    const readingTimeMinutes = computeReadingTime({
        title: post.title,
        summary: post.summary,
        content: post.content ?? [],
    })

    const payload = {
        slug: post.slug,
        title: post.title,
        summary: post.summary,
        tags: Array.isArray(post.tags) ? post.tags : [],
        cover: post.cover ?? null,
        content: post.content ?? [],
        published_at: post.date,
        reading_time_minutes: readingTimeMinutes,
    }

    const { error } = await supabase
        .from('blog_posts')
        .upsert(payload, { onConflict: 'slug', ignoreDuplicates: false })

    if (error) {
        throw new Error(`Failed to upsert post "${post.slug}": ${error.message}`)
    }

    console.log(`âœ“ Migrated ${post.slug} (${payload.tags.length} tags, ${assetMap.size} assets)`)
}

async function main() {
    const entries = await fs.readdir(CONTENT_DIR)
    const postFiles = entries.filter((name) => name.endsWith('.json')).sort()

    for (const fileName of postFiles) {
        try {
            await migratePost(fileName)
        } catch (error) {
            console.error(`âœ— Failed to migrate ${fileName}:`, error.message)
        }
    }
}

main().catch((error) => {
    console.error(error)
    process.exit(1)
})

