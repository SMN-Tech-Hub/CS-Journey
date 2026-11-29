import { Briefcase } from "lucide-react";

export function OjtProgressTracker() {
  return (
    <div className="rounded-xl border border-slate-200 bg-paper p-5">
      <div className="mb-2 flex justify-between font-mono text-xs"><span className="flex items-center gap-1.5 font-bold uppercase text-emerald-700"><Briefcase className="h-3.5 w-3.5" />486-Hour OJT Tracker</span><span className="font-bold text-emerald-700">486 / 486 hrs</span></div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"><div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-600 to-indigo-600" /></div>
      <p className="mt-2 font-mono text-[11px] text-slate-500">Junior Full-Stack Developer Intern • Completed May 2026</p>
    </div>
  );
}
