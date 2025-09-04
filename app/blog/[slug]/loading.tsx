export default function LoadingPost() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="h-64 w-full rounded-3xl bg-white/10 animate-pulse" />
      <div className="mt-4 h-3 w-40 bg-white/10 rounded animate-pulse" />
      <div className="mt-2 h-8 w-5/6 bg-white/10 rounded animate-pulse" />
      <div className="mt-6 space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 w-full bg-white/10 rounded animate-pulse" />
        ))}
      </div>
    </div>
  )
} 