export default function LoadingSkeleton() {
  return (
    <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-soft">
      <div className="h-4 w-24 animate-pulse rounded bg-slate-800" />
      <div className="h-6 w-3/4 animate-pulse rounded bg-slate-800" />
      <div className="h-4 w-full animate-pulse rounded bg-slate-800" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-slate-800" />
    </div>
  );
}
