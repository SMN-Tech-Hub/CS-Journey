import type { Metadata } from "next";
import { CheckCircle2, Sparkles, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CurriculumTimeline } from "@/components/about/CurriculumTimeline";
import { OjtProgressTracker } from "@/components/about/OjtProgressTracker";
import { SkillMatrix } from "@/components/about/SkillMatrix";
import { getCurriculum } from "@/services/profileService";
import { PROFILE } from "@/lib/constants";

export const metadata: Metadata = { title: "About & Curriculum", description: "Rafael Mendoza's BSCS curriculum roadmap and 486-hour OJT tracker." };

export default function AboutPage() {
  const curriculum = getCurriculum();
  const milestones = ["Dean's Lister — 1st Year to 4th Year", "Undergraduate Thesis Defended: IoT & FastAPI Flood Risk System", "18+ Pull Requests Merged in Production OJT Monorepo", "486 / 486 CHED-Required OJT Internship Hours Completed"];
  return (
    <Container><div className="space-y-10 py-10 sm:py-14">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="grid gap-8 border-b border-slate-200 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7"><div className="mb-4 flex items-center gap-4"><div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-indigo-800 text-2xl font-bold text-white">{PROFILE.initials}</div><div><div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs text-emerald-700"><Sparkles className="h-3 w-3" />Open to Junior Software Engineer Roles</div><h1 className="font-serif text-4xl font-bold">{PROFILE.name}</h1><p className="mt-1 flex items-center gap-2 font-mono text-xs text-slate-600"><span>BS Computer Science • Class of 2026</span><span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-emerald-600" />{PROFILE.location}</span></p></div></div></div>
          <div className="lg:col-span-5"><OjtProgressTracker /></div>
        </div>
        <div className="grid gap-8 pt-8 lg:grid-cols-12"><div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7"><h2 className="font-serif text-2xl font-bold text-slate-900">About This Developer Journal</h2><p>I started BS Computer Science with zero prior coding experience—just curiosity about how software works beneath the screen. Eight semesters carried me through C memory pointers, Java architectures, relational databases, Scrum sprints, and an IoT flood-monitoring thesis.</p><p>My 486-hour OJT was completed inside a production TypeScript, Next.js, Node.js, and PostgreSQL codebase. This journal documents the technical breakthroughs and engineering habits built along the way.</p></div><div className="space-y-2.5 lg:col-span-5"><h3 className="font-mono text-xs font-bold uppercase text-slate-500">Academic & Engineering Milestones</h3>{milestones.map((milestone) => <div key={milestone} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /><span>{milestone}</span></div>)}</div></div>
      </section>
      <section className="space-y-5"><h2 className="font-serif text-3xl font-bold">BSCS Curriculum & Tech Stack Evolution</h2><CurriculumTimeline items={curriculum} /><SkillMatrix /></section>
    </div></Container>
  );
}
