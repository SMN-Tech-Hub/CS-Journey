import type { ContentBlock } from "@/types/blog";

export function TableOfContents({ content }: { content: ContentBlock[] }) {
  const headings = content.filter((block): block is Extract<ContentBlock, { type: "heading" }> => block.type === "heading");
  return (
    <aside className="rounded-xl border border-slate-200 bg-paper p-4">
      <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-500">On this page</h2>
      <ol className="space-y-2">
        {headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`} className="text-xs text-slate-600 hover:text-emerald-700">{heading.text}</a></li>)}
      </ol>
    </aside>
  );
}
