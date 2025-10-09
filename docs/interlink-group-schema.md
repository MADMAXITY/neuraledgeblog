# Interlink Group Component

The `interlinkGroup` node renders a single container showcasing multiple related blog posts in compact cards. Use it in pillar posts to surface cluster articles or other supporting resources.

## JSON Structure

- **type**: `"interlinkGroup"`
- **items**: Array of objects containing:
  - **slug**: string — the slug of the post to link to.

Example:

```json
{
  "type": "interlinkGroup",
  "items": [
    { "slug": "ai-for-business-growth" },
    { "slug": "ai-automation-for-restaurant-industry" },
    { "slug": "building-autonomous-ai-agents" }
  ]
}
```

Each slug pulls the linked post’s cover image, title, and summary automatically.
