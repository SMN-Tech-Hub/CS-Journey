import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/types/blog";
import { Badge } from "@/components/ui/Badge";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-emerald-600/50 hover:shadow-md">
      <div>
        <div className="mb-3.5 flex items-center gap-2"><Badge category={post.category} /><span className="font-mono text-xs text-slate-400">{post.orderLabel}</span></div>
        <div className="mb-1.5 font-mono text-xs text-emerald-700">{post.semester}</div>
        <Link href={`/posts/${post.id}`}><h2 className="mb-2.5 font-serif text-2xl font-bold leading-snug hover:text-emerald-700">{post.title}</h2></Link>
        <p className="mb-5 text-sm leading-relaxed text-slate-600">{post.subtitle}</p>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 pt-4">
        <div className="flex items-center gap-3 font-mono text-xs text-slate-500"><span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{post.date}</span><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.readTime}</span></div>
        <Link href={`/posts/${post.id}`} className="flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700">Read <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </div>
    </article>
  );
}
