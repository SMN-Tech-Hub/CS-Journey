import { Cpu, Database, Globe, Server } from "lucide-react";
import type { CurriculumItem } from "@/types/curriculum";

const icons = [Cpu, Database, Globe, Server];

export function CurriculumTimeline({ items }: { items: CurriculumItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {items.map((item, index) => {
        const Icon = icons[index] ?? Cpu;
        return (
          <article key={item.year} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700"><Icon className="h-5 w-5" /></span><div><h3 className="font-mono font-bold">{item.year}</h3><p className="font-mono text-xs text-slate-500">{item.subtitle}</p></div></div>
            <div className="mb-4"><div className="mb-1.5 font-mono text-[11px] uppercase text-slate-400">Core Subjects</div><ul className="space-y-1 text-sm">{item.subjects.map((subject) => <li key={subject} className="flex items-center gap-2 text-slate-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />{subject}</li>)}</ul></div>
            <div className="mb-4 rounded-lg border border-slate-200 bg-paper p-3 text-xs"><span className="font-mono font-semibold text-indigo-600">Key Project: </span>{item.project}</div>
            <div className="flex flex-wrap gap-1.5">{item.stack.map((tech) => <span key={tech} className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-700">{tech}</span>)}</div>
          </article>
        );
      })}
    </div>
  );
}
