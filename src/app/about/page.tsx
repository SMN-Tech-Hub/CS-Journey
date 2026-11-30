import type { Metadata } from "next";
import { CheckCircle2, Sparkles, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CurriculumTimeline } from "@/components/about/CurriculumTimeline";
import { OjtProgressTracker } from "@/components/about/OjtProgressTracker";
import { SkillMatrix } from "@/components/about/SkillMatrix";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { getCurriculum } from "@/services/profileService";
import { PROFILE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About & Curriculum",
  description: "'CS-Journey's BSCS curriculum roadmap and 500-hour OJT tracker.",
};

export default function AboutPage() {
  const curriculum = getCurriculum();
  const milestones = [
    "Undergraduate Thesis Defended: DEVELOPMENT OF AN AI-BASED PROTOTYPE FOR HERITAGE ARTIFACT DAMAGE PROGRESSION MONITORING USING COMPUTER VISION & RF TECHNOLOGY",
    "500 / 500 CHED-Required OJT Internship Hours Completed",
  ];

  return (
    <Container>
      <div className="space-y-10 py-10 sm:py-14">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 border-b border-slate-200 pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-4">
                <ProfileAvatar />
                <div>
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs text-emerald-700">
                    <Sparkles className="h-3 w-3" />
                    Open to Computer Science Roles
                  </div>
                  <h1 className="font-serif text-4xl font-bold">{PROFILE.name}</h1>
                  <p className="mt-1 flex items-center gap-2 font-mono text-xs text-slate-600">
                    <span>BS Computer Science • Class of 2026</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      {PROFILE.location}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <OjtProgressTracker />
            </div>
          </div>
          <div className="grid gap-8 pt-8 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7">
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                About This Developer Journal
              </h2>
              <p>
                I started BS Computer Science with zero prior coding experience—just curiosity about
                how software works beneath the screen. Seven semesters carried me through foundational
                programming, relational database systems, Scrum sprints, and an undergraduate thesis
                focused on developing an AI-based system for heritage artifacts using computer vision
                and Radio Frequency (RF) technology. My OJT immersion gave me hands-on experience
                designing structured administrative workflows, digital file organization systems, and
                cloud management processes. This journal documents the technical breakthroughs, system
                architectures, and engineering habits built along the way.
              </p>
            </div>
            <div className="space-y-2.5 lg:col-span-5">
              <h3 className="font-mono text-xs font-bold uppercase text-slate-500">
                Academic Milestones
              </h3>
              {milestones.map((milestone) => (
                <div key={milestone} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{milestone}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="space-y-5">
          <h2 className="font-serif text-3xl font-bold">BSCS Curriculum</h2>
          <CurriculumTimeline items={curriculum} />
          <SkillMatrix />
        </section>
      </div>
    </Container>
  );
}