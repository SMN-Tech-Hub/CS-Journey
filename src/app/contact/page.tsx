import type { Metadata } from "next";
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { PROFILE } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact", description: "Contact Rafael Mendoza about junior software engineering opportunities." };

export default function ContactPage() {
  return (
    <Container><div className="grid items-start gap-8 py-10 sm:py-14 lg:grid-cols-12">
      <section className="space-y-6 lg:col-span-5"><div><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500" />Available for Full-Time Roles</div><h1 className="mb-3 font-serif text-4xl font-bold">Let&apos;s Build Reliable Software Together.</h1><p className="text-base leading-relaxed text-slate-600">Actively looking for Junior Software Engineer, Full-Stack Developer, and Backend Engineer opportunities.</p></div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="mb-3 font-mono text-xs font-bold uppercase text-slate-500">Direct Channels</h2><a href={`mailto:${PROFILE.email}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-paper p-3"><span className="flex items-center gap-3"><Mail className="h-4 w-4 text-emerald-600" /><span><span className="block font-mono text-xs font-semibold">Email</span><span className="font-mono text-xs text-slate-500">{PROFILE.email}</span></span></span><Copy className="h-3.5 w-3.5 text-slate-400" /></a><a href={PROFILE.github} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-paper p-3"><span className="flex items-center gap-3"><Github className="h-4 w-4 text-indigo-600" /><span className="font-mono text-xs font-semibold">GitHub</span></span><ArrowUpRight className="h-3.5 w-3.5" /></a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-paper p-3"><span className="flex items-center gap-3"><Linkedin className="h-4 w-4 text-sky-600" /><span className="font-mono text-xs font-semibold">LinkedIn</span></span><ArrowUpRight className="h-3.5 w-3.5" /></a></div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"><ContactForm /></section>
    </div></Container>
  );
}
