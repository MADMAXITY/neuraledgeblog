import PostCard, { PostCardProps } from "@/components/PostCard"
import Link from "next/link"

export default function SimilarPosts({ posts }: { posts: PostCardProps[] }) {
    if (posts.length === 0) return null

    return (
        <section className="py-12">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-center font-heading text-3xl">You might also like</h2>
                <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <PostCard key={post.slug} {...post} />
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <Link href="/blog" className="text-sm font-semibold text-textSecondary hover:text-textPrimary">
                        View all posts &rarr;
                    </Link>
                </div>
            </div>
        </section>
    )
}
