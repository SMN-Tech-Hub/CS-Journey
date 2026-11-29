export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
      <p className="mb-3 font-mono text-sm">No chronicles matched your current filters.</p>
      <button onClick={onReset} className="rounded-lg bg-slate-900 px-4 py-2 font-mono text-xs text-white">
        Show all posts
      </button>
    </div>
  );
}
