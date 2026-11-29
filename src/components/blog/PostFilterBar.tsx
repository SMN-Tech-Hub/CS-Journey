"use client";

import { useMemo, useState } from "react";
import { Search, Tag, X } from "lucide-react";
import type { BlogPost } from "@/types/blog";
import { CATEGORIES } from "@/lib/constants";
import { filterPosts, getAllTags } from "@/services/postService";
import { PostCard } from "@/components/blog/PostCard";
import { EmptyState } from "@/components/ui/EmptyState";

export function PostFilterBar({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [tag, setTag] = useState<string>();
  const [query, setQuery] = useState("");
  const tags = useMemo(() => getAllTags(), []);
  const filtered = useMemo(() => filterPosts({ category, tag, query }), [category, tag, query]);

  const reset = () => { setCategory("All"); setTag(undefined); setQuery(""); };
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-xs ${category === item ? "border-slate-900 bg-slate-900 font-semibold text-white" : "border-slate-200 bg-paper text-slate-600"}`}>{item}</button>
            ))}
          </div>
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search posts, tech, topics..." className="w-full rounded-lg border border-slate-200 bg-paper py-2 pl-9 pr-8 font-mono text-xs outline-none focus:ring-2 focus:ring-emerald-600/30" />
            {query && <button onClick={() => setQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2"><X className="h-3.5 w-3.5 text-slate-400" /></button>}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-slate-200 pt-3">
          <span className="mr-1 flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-400"><Tag className="h-3 w-3" />Topics:</span>
          {tags.map((item) => <button key={item} onClick={() => setTag(tag === item ? undefined : item)} className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] ${tag === item ? "bg-emerald-700 font-medium text-white" : "bg-slate-100 text-slate-600"}`}>#{item}</button>)}
        </div>
      </section>
      <div className="flex justify-between"><h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">Showing {filtered.length} of {posts.length} Chronicles</h2>{(category !== "All" || tag || query) && <button onClick={reset} className="font-mono text-xs text-emerald-700">Reset all filters</button>}</div>
      {filtered.length === 0 ? <EmptyState onReset={reset} /> : <div className="grid grid-cols-1 gap-6 md:grid-cols-2">{filtered.map((post) => <PostCard key={post.id} post={post} />)}</div>}
    </div>
  );
}
