import Link from "next/link";
import Image from "next/image";
import { ListOrdered } from "lucide-react";
import type { BlogPost } from "@/types/blog";
import { Badge } from "@/components/ui/Badge";

export function JourneyIndex({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between"><h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-700"><ListOrdered className="h-4 w-4" />Start Here • Full 8-Post Journey Index</h2><span className="hidden font-mono text-xs text-slate-500 sm:block">8 / 8 Chronicles Published</span></div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((post) => (
          <Link key={post.id} href={`/posts/${post.id}`} className="flex min-h-32 flex-col justify-between rounded-xl border border-slate-200 bg-paper p-3 hover:border-emerald-600/50">
            {post.images?.[0] && (
              <div className="mb-2 h-32 w-full overflow-hidden rounded-lg">
                <Image src={post.images[0]} alt={post.title} width={400} height={200} className="h-full w-full object-cover" />
              </div>
            )}
            <div><div className="mb-1.5 flex justify-between"><Badge category={post.category} compact /><span className="font-mono text-[10px] text-slate-400">{post.orderLabel}</span></div><h3 className="font-sans text-xs font-semibold leading-snug">{post.title}</h3></div>
            <div className="mt-2 flex justify-between border-t border-slate-200 pt-1.5 font-mono text-[10px] text-slate-500"><span>{post.readTime}</span><span className="text-emerald-700">Read →</span></div>
          </Link>
        ))}
      </div>
    </section>
  );
}
