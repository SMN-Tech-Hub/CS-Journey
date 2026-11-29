import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2"><Terminal className="h-4 w-4 text-emerald-600" /><span>rafael.dev // BSCS Journey</span></div>
        <div className="flex gap-4"><Link href="/" className="hover:text-emerald-700">Journal</Link><Link href="/about" className="hover:text-emerald-700">About</Link><Link href="/contact" className="hover:text-emerald-700">Contact</Link></div>
      </div>
    </footer>
  );
}
