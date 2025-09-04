### NeuralEdge Blog JSON Content Model

This document defines the JSON schema used for posts under `content/*.json` and examples for each node type.

---

## Post object
- **slug**: string (required) — URL segment. Must match file name.
- **title**: string (required)
- **date**: string (required, ISO `YYYY-MM-DD`)
- **tags**: string[] (required)
- **summary**: string (required)
- **cover**: string (optional) — path under `public/` (e.g., `/images/posts/x/cover.jpg`).
- **content**: ContentNode[] (required)

Notes
- Reading time is computed automatically at build.
- All content is rendered from JSON (no MDX).

Example
```json
{
  "slug": "hello-neuraledge",
  "title": "Welcome to the NeuralEdge Blog",
  "date": "2025-09-05",
  "tags": ["neuraledge", "blog", "ai-automation"],
  "summary": "Short summary here…",
  "cover": "/images/posts/hello-neuraledge/cover.jpg",
  "content": []
}
```

---

## ContentNode union
The `content` array accepts the following node types.

### 1) heading
- **type**: `"heading"`
- **level**: 1 | 2 | 3
- **text**: string

```json
{ "type": "heading", "level": 2, "text": "Section title" }
```

### 2) paragraph
- **type**: `"paragraph"`
- **text**: string (markdown allowed: bold, italic, links)

```json
{ "type": "paragraph", "text": "Supports **bold**, _italic_, and [links](https://example.com)." }
```

### 3) divider
- **type**: `"divider"`

```json
{ "type": "divider" }
```

### 4) callout
- **type**: `"callout"`
- **calloutType**: `"tip" | "note" | "warn" | "info"`
- **text**: string

```json
{ "type": "callout", "calloutType": "tip", "text": "Helpful tip…" }
```

### 5) image
- **type**: `"image"`
- **src**: string — path under `public/`
- **alt**: string (optional)
- **caption**: string (optional)

```json
{ "type": "image", "src": "/images/posts/x/diagram.png", "alt": "Diagram", "caption": "Architecture" }
```

### 6) code
- **type**: `"code"`
- **language**: string (optional, e.g., `ts`, `json`)
- **code**: string (raw code)

```json
{ "type": "code", "language": "ts", "code": "console.log('hello')" }
```

### 7) quote
- **type**: `"quote"`
- **text**: string
- **cite**: string (optional)

```json
{ "type": "quote", "text": "Simplicity scales.", "cite": "NeuralEdge" }
```

### 8) list
- **type**: `"list"`
- **ordered**: boolean (optional; defaults to unordered)
- **items**: string[]

```json
{ "type": "list", "ordered": true, "items": ["Step one", "Step two"] }
```

### 9) featuresGrid
2‑column feature cards.
- **type**: `"featuresGrid"`
- **items**: Array<{ icon?: string; title: string; text: string }>
  - **icon**: optional Material icon name (see Icon Registry)
  - **title**: string
  - **text**: string

```json
{
  "type": "featuresGrid",
  "items": [
    { "icon": "bolt", "title": "Fast Triage", "text": "Automate evidence gathering." },
    { "icon": "insights", "title": "Root Cause Hints", "text": "Surface anomalies." }
  ]
}
```

### 10) iconBar
Centered icon + title + copy, responsive 4‑up.
- **type**: `"iconBar"`
- **items**: Array<{ icon?: string; title: string; text: string }>

```json
{
  "type": "iconBar",
  "items": [
    { "icon": "check", "title": "Schema", "text": "JSON schema on inputs/outputs." },
    { "icon": "growth", "title": "Metrics", "text": "SLIs on accuracy, latency, cost." }
  ]
}
```

### 11) statsList
Results/metrics list with optional heading/caption.
- **type**: `"statsList"`
- **heading**: string (optional)
- **caption**: string (optional)
- **items**: Array<{ value: string; text: string }>

```json
{
  "type": "statsList",
  "heading": "Results heading",
  "caption": "Caption for proof link.",
  "items": [
    { "value": "90%", "text": "Improved satisfaction." },
    { "value": "-30%", "text": "Lower handle time." }
  ]
}
```

---

## Icon Registry (Material Icons)
Provide icon names in nodes that support `icon`.

Currently supported names:
- `check`
- `bolt`
- `clock`
- `growth`
- `shield`
- `insights`
- `rocket`

Extend by updating `components/Icon.tsx` to map new names to `@mui/icons-material` components.

---

## Authoring Tips
- Prefer short paragraphs; use `divider` to group sections.
- Keep lists to 3–6 bullets.
- Supply `cover` images for better OG/Twitter cards.
- Use `statsList` for concrete outcomes; values can be percentages or deltas.
- `featuresGrid` is ideal for benefits/use cases; `iconBar` for quick scannable points. 