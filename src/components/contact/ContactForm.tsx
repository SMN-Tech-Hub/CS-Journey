"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import type { ContactPayload, ContactFieldErrors } from "@/types/contact";

const initial: ContactPayload = { name: "", email: "", subject: "Junior Software Engineer Opportunity", message: "" };

export function ContactForm() {
  const [payload, setPayload] = useState(initial);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json() as { errors?: ContactFieldErrors; message?: string };
    if (!response.ok) { setErrors(result.errors ?? {}); setStatus("error"); return; }
    setErrors({}); setStatus("success");
  };

  if (status === "success") return (
    <div className="py-10 text-center"><CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" /><h2 className="mt-4 font-serif text-2xl font-bold">Message Received!</h2><p className="mt-2 text-sm text-slate-600">Thank you for reaching out. I’ll respond within 24 hours.</p><button onClick={() => { setPayload(initial); setStatus("idle"); }} className="mt-5 rounded-lg bg-emerald-700 px-4 py-2 font-mono text-xs text-white">Send another message</button></div>
  );

  return (
    <form onSubmit={submitForm} noValidate className="space-y-4">
      <h2 className="font-serif text-2xl font-bold">Send a Message</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {(["name", "email"] as const).map((field) => (
          <div key={field}><label htmlFor={field} className="mb-1.5 block font-mono text-xs font-medium">{field === "name" ? "Your Name *" : "Email Address *"}</label><input id={field} type={field === "email" ? "email" : "text"} value={payload[field]} onChange={(event) => setPayload({ ...payload, [field]: event.target.value })} className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none ${errors[field] ? "border-rose-500" : "border-slate-300"}`} />{errors[field] && <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-rose-500"><AlertCircle className="h-3 w-3" />{errors[field]}</p>}</div>
        ))}
      </div>
      <div><label htmlFor="subject" className="mb-1.5 block font-mono text-xs font-medium">Inquiry Topic</label><select id="subject" value={payload.subject} onChange={(event) => setPayload({ ...payload, subject: event.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"><option>Junior Software Engineer Opportunity</option><option>Full-Stack / Backend Role Inquiry</option><option>Thesis / OJT Discussion</option><option>General Feedback on Blog</option></select></div>
      <div><label htmlFor="message" className="mb-1.5 block font-mono text-xs font-medium">Message *</label><textarea id="message" rows={5} value={payload.message} onChange={(event) => setPayload({ ...payload, message: event.target.value })} className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none ${errors.message ? "border-rose-500" : "border-slate-300"}`} />{errors.message && <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-rose-500"><AlertCircle className="h-3 w-3" />{errors.message}</p>}</div>
      {status === "error" && <p className="text-sm text-rose-600">Please correct the highlighted fields.</p>}
      <button type="submit" disabled={status === "loading"} className="flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"><Send className="h-4 w-4" />{status === "loading" ? "Sending..." : "Send Message"}</button>
    </form>
  );
}
