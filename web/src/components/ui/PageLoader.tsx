export function PageLoader() {
  return (
    <div className="flex items-center justify-center py-24" role="status" aria-label="加载中">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        <span className="text-sm text-muted font-sans">加载中…</span>
      </div>
    </div>
  );
}

export function ReaderSkeleton() {
  return (
    <div className="max-w-reader mx-auto px-4 py-8 lg:px-8 animate-pulse" aria-hidden>
      <div className="h-8 bg-border rounded w-3/4 mb-4" />
      <div className="h-4 bg-border rounded w-full mb-2" />
      <div className="h-4 bg-border rounded w-5/6 mb-8" />
      <div className="space-y-4">
        <div className="h-32 bg-border rounded-[var(--radius-lg)]" />
        <div className="h-32 bg-border rounded-[var(--radius-lg)]" />
        <div className="h-24 bg-border rounded-[var(--radius-lg)]" />
      </div>
    </div>
  );
}
