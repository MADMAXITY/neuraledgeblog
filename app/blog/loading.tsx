export default function Loading() {
    return (
        <div className="min-h-screen bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col items-center gap-6 py-20">
                    {/* Animated spinner */}
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-cyan-500/20 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-cyan-500 rounded-full animate-spin"></div>
                    </div>
                    {/* Loading text */}
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-lg font-semibold text-textPrimary">Loading Blog Posts...</p>
                        <p className="text-sm text-textSecondary">Fetching latest articles</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
