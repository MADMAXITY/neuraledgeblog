export default function LoadingBlog() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="h-8 w-40 bg-white/10 rounded mb-6 animate-pulse" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-3xl ring-1 ring-white/10 bg-white/5 animate-pulse">
            <div className="h-44 w-full bg-white/10" />
            <div className="p-5 space-y-3">
              <div className="h-3 w-24 bg-white/10 rounded" />
              <div className="h-5 w-3/4 bg-white/10 rounded" />
              <div className="h-4 w-full bg-white/10 rounded" />
              <div className="h-4 w-5/6 bg-white/10 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 