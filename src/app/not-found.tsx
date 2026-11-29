import Link from "next/link";

export default function NotFound() {
  return <div className="mx-auto max-w-xl px-4 py-24 text-center"><p className="font-mono text-xs uppercase text-emerald-700">404</p><h1 className="mt-2 font-serif text-4xl font-bold">Page not found</h1><p className="mt-3 text-slate-600">This journal entry or page does not exist.</p><Link href="/" className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">Return to Journal</Link></div>;
}
