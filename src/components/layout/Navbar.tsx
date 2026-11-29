"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, Menu, X, BookOpen, User, Mail } from "lucide-react";

const links = [
  { href: "/", label: "Journal / Blog", icon: BookOpen },
  { href: "/about", label: "About & Curriculum", icon: User },
  { href: "/contact", label: "Contact", icon: Mail }
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white"><Terminal className="h-4 w-4" /></span>
          <div>
            <div className="font-mono text-sm font-bold"><span>rafael.dev</span><span className="text-emerald-600"> //</span> BSCS Log</div>
            <p className="hidden text-[11px] text-slate-500 sm:block">1st Year to 486-Hr OJT • Philippines</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium ${pathname === href ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
              <Icon className="h-4 w-4" /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <button className="rounded-lg border border-slate-200 p-2 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
              <Icon className="h-4 w-4" />{label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
