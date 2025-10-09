# NeuralEdge Lab â€” Blog

Premium, modern blog for NeuralEdge Lab (AIâ€‘automation & research studio). Built with Next.js 14 App Router, TailwindCSS, Framer Motion, and JSONâ€‘based posts.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- TailwindCSS + @tailwindcss/typography
- Framer Motion
- React Markdown (paragraph rendering)
- MUI Icons (Google Material Icons)
- Resend (email)

## Getting Started
1) Install deps
```bash
npm install
```

2) Environment
Create `.env.local` based on the values below:
```bash
# public site base (used for canonical/OG/sitemap/rss)
NEXT_PUBLIC_SITE_URL=https://neuraledge.example.com

# email (Resend)
RESEND_API_KEY=sk_xxx
RESEND_TO_EMAIL=agent@neuraledge.com
RESEND_FROM_EMAIL=onboarding@resend.dev

# supabase (blog content + media)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=service_role_key
SUPABASE_ANON_KEY=anon_key
SUPABASE_BUCKET=blog-images
```

3) Run dev server
```bash
npm run dev
```

4) Build
```bash
npm run build && npm start
```

## Project Structure
```
app/                 # Next.js App Router pages and routes
  blog/              # Blog index and post page
  contact/           # Contact page
  about/             # About page
  feed.xml/          # RSS feed route
  sitemap.ts         # Sitemap
  robots.ts          # Robots
components/          # UI components (cards, renderer, etc.)
content/             # JSON posts (*.json)
lib/                 # posts + SEO helpers
public/              # static assets (logo, favicon, images)
scripts/             # maintenance scripts (Supabase migration)
docs/content-schema.md  # JSON content model reference
```

## Content Model (JSON)
Posts live in `content/*.json`.
```json
{
  "slug": "hello-neuraledge",
  "title": "Welcome to the NeuralEdge Blog",
  "date": "2025-09-05",
  "tags": ["neuraledge", "blog", "ai-automation"],
  "summary": "Short summary hereâ€¦",
  "cover": "/images/posts/hello-neuraledge/cover.jpg",
  "content": [
    { "type": "heading", "level": 1, "text": "Heading text" },
    { "type": "paragraph", "text": "Supports **bold**, _italic_, and links." },
    { "type": "divider" },
    { "type": "callout", "calloutType": "tip", "text": "Helpful tipâ€¦" }
  ]
}
```
- Full schema, examples, and supported sections are documented in `docs/content-schema.md`.

### Supported Sections
- heading (h1â€“h3), paragraph (markdown), divider, callout (tip|note|warn|info)
- image (caption), code, quote, list (ordered/unordered)
- featuresGrid (icon+title+text), iconBar (icon+title+text), statsList (value+text)
- Icon names come from Material Icons; mapping in `components/Icon.tsx` (e.g., `bolt`, `check`, `shield`, `clock`, `growth`, `insights`, `rocket`).

## SEO
- Canonical, OpenGraph, and Twitter tags per route
- Sitemap: `app/sitemap.ts`
- Robots: `app/robots.ts`
- RSS: `app/feed.xml/route.ts`
- JSONâ€‘LD: website (global), blog index, article (post), breadcrumbs (post)

## Emails
- Contact form: `POST /api/contact` (Resend)
- Newsletter form: `POST /api/newsletter` (Resend)
- Configure `RESEND_API_KEY`, `RESEND_TO_EMAIL`, and `RESEND_FROM_EMAIL` in `.env.local`.

## Styling & UX
- Dark theme by default, light theme available (`next-themes`)
- Design tokens via CSS variables (colors, fonts)
- Subtle gradient accents in header and cards
- Responsive grids (1/2/3 cols), accessible colors, focus states


## Supabase Setup
1. Run the SQL in `docs/supabase-setup.sql` inside the Supabase SQL editor to create tables and policies.
2. The script also creates a public `blog-images` bucket; if it already exists you can ignore the notice.
3. Execute `npm run migrate:supabase` locally to upload JSON posts and images to Supabase.

## Commands
- `npm run dev` �?"" start dev server
- `npm run build` �?"" production build
- `npm start` �?"" start production server
- `npm run lint` �?"" lint
- `npm run migrate:supabase` �?"" push local posts and images into Supabase

## Deployment
- Any Next.jsâ€‘compatible host (Vercel recommended)
- Set environment variables on the host (see above)
- Ensure `public/favicon.png` is present

## License
Proprietary â€” Â© NeuralEdge Lab. All rights reserved. 






