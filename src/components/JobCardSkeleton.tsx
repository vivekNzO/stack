export function JobCardSkeleton() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/60 bg-white p-6 shadow-sm">
      <div className="min-w-0 flex-1 animate-pulse">
        <div className="h-5 w-3/4 rounded bg-gray-200" />
        <div className="mt-2 h-4 w-1/2 rounded bg-gray-100" />
        <div className="mt-3 flex gap-2">
          <div className="h-4 w-20 rounded bg-gray-100" />
          <div className="h-4 w-16 rounded bg-gray-100" />
          <div className="h-4 w-24 rounded bg-gray-100" />
        </div>
      </div>
      <div className="h-8 w-8 shrink-0 rounded bg-gray-100" />
    </div>
  );
}
