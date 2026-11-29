import type { PostCategory } from "@/types/blog";

interface BadgeProps {
  category: PostCategory;
  compact?: boolean;
}

const styles: Record<PostCategory, string> = {
  "1st Year": "bg-emerald-50 text-emerald-800 border-emerald-200",
  "2nd Year": "bg-indigo-50 text-indigo-800 border-indigo-200",
  "3rd Year": "bg-sky-50 text-sky-800 border-sky-200",
  "4th Year": "bg-violet-50 text-violet-800 border-violet-200",
  OJT: "bg-amber-50 text-amber-800 border-amber-200",
  "Final Reflection": "bg-rose-50 text-rose-800 border-rose-200"
};

export function Badge({ category, compact = false }: BadgeProps) {
  return (
    <span className={`rounded-md border font-mono text-[11px] font-semibold ${compact ? "px-2 py-0.5" : "px-2.5 py-1"} ${styles[category]}`}>
      {category}
    </span>
  );
}
