import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPost } from "@/types/blog";

export function PostNavigation({ previous, next }: { previous?: BlogPost; next?: BlogPost }) {
  return (
    <nav className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
      {previous ? <Link href={`/posts/${previous.id}`} className="rounded-xl border border-slate-200 p-4 hover:border-emerald-600/50"><span className="flex items-center gap-1 font-mono text-xs text-slate-500"><ChevronLeft className="h-3.5 w-3.5" />Previous</span><span className="mt-1 block text-sm font-semibold">{previous.title}</span></Link> : <div />}
      {next ? <Link href={`/posts/${next.id}`} className="rounded-xl border border-slate-200 p-4 text-right hover:border-emerald-600/50"><span className="flex items-center justify-end gap-1 font-mono text-xs text-slate-500">Next<ChevronRight className="h-3.5 w-3.5" /></span><span className="mt-1 block text-sm font-semibold">{next.title}</span></Link> : null}
    </nav>
  );
}
