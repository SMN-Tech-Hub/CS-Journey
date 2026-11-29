"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps { code: string; language: string }

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0c0f16]">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2"><span className="font-mono text-xs text-slate-400">{language}</span><button onClick={copy} className="flex items-center gap-1 text-slate-400 hover:text-white" aria-label="Copy code">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}<span className="font-mono text-xs">{copied ? "Copied" : "Copy"}</span></button></div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed"><code className="font-mono text-slate-200">{code}</code></pre>
    </div>
  );
}
