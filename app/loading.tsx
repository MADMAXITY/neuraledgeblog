export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-3xl border border-token-muted bg-token-surface animate-pulse">
            <div className="h-44 w-full" style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 20%, transparent)' }} />
            <div className="p-5 space-y-3">
              <div className="h-3 w-24 rounded" style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 20%, transparent)' }} />
              <div className="h-5 w-3/4 rounded" style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 20%, transparent)' }} />
              <div className="h-4 w-full rounded" style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 15%, transparent)' }} />
              <div className="h-4 w-5/6 rounded" style={{ backgroundColor: 'color-mix(in srgb, var(--text-secondary) 15%, transparent)' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 
