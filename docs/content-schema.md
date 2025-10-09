### NeuralEdge Blog JSON Content Model

This document defines the JSON schema used for posts under `content/*.json` and examples for each node type.

---

## Post object
- **slug**: string (required) â€” URL segment. Must match file name.
- **title**: string (required)
- **date**: string (required, ISO `YYYY-MM-DD`)
- **tags**: string[] (required)
- **summary**: string (required)
- **cover**: string (optional) â€” path under `public/` (e.g., `/images/posts/x/cover.jpg`).
- **content**: ContentNode[] (required)

Notes
- Reading time is computed automatically at build.
- All content is rendered from JSON (no MDX).



## ContentNode union
The `content` array accepts the following node types.

### 1) heading
- **type**: `"heading"`
- **level**: 1 | 2 | 3
- **text**: string

### 2) paragraph
- **type**: `"paragraph"`
- **text**: string (markdown allowed: bold, italic, links)

### 3) divider
- **type**: `"divider"`

### 4) callout
- **type**: `"callout"`
- **calloutType**: `"tip" | "note" | "warn" | "info"`
- **text**: string

### 5) image
- **type**: `"image"`
- **src**: string â€” path under `public/`
- **alt**: string (optional)
- **caption**: string (optional)

### 6) code
- **type**: `"code"`
- **language**: string (optional, e.g., `ts`, `json`)
- **code**: string (raw code)

### 7) quote
- **type**: `"quote"`
- **text**: string
- **cite**: string (required)

### 8) list
- **type**: `"list"`
- **ordered**: boolean (optional; defaults to unordered)
- **items**: string[]

### 9) featuresGrid
2â€‘column feature cards.
- **type**: `"featuresGrid"`
- **items**: Array<{ icon?: string; color?: string; title: string; text: string }>
  - **icon**: optional Material icon name (see Icon Registry)
  - **color**: optional palette key (e.g., `emerald`, `pink-intense`) to reserve a specific glow
  - **title**: string
  - **text**: string

### 10) iconBar
Centered icon + title + copy, responsive 4â€‘up.
- **type**: `"iconBar"`
- **items**: Array<{ icon?: string; color?: string; title: string; text: string }>
  - **color**: optional palette key to override the automatically assigned glow
  - **icon**: optional Material icon name (see Icon Registry)

### 11) statsList
Results/metrics list with optional heading/caption.
- **type**: `"statsList"`
- **heading**: string (optional)
- **caption**: string (optional)
- **items**: Array<{ value: string; text: string }>

### 12) table
Data table with headers and rows for structured information display.
- **type**: `"table"`
- **headers**: string[] (column headers)
- **rows**: string[][] (data rows)

### 13) processSteps
Breaks down a complex strategy into simple, numbered steps. Builds trust by showcasing your methodology.
- **type**: `"processSteps"`
- **items**: Array<{ step: string; title: string; text: string }>

### 14) ctaBlock
A dedicated call-to-action block to guide readers toward conversion.
- **type**: `"ctaBlock"`
- **heading**: string
- **text**: string
- **buttonText**: string
- **buttonLink**: string

### 15) faq
An interactive accordion list for frequently asked questions.
- **type**: `"faq"`
- **items**: Array<{ q: string; a: string }>
  - **q**: The question (string).
  - **a**: The answer (string, supports markdown).


