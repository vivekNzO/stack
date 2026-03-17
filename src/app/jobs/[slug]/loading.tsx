export default function JobDetailLoading() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <div className="mb-6 h-4 w-24 animate-pulse rounded bg-gray-200" />
        <div className="animate-pulse rounded-xl border bg-white p-8 shadow-sm">
          <div className="flex gap-4">
            <div className="h-14 w-14 shrink-0 rounded-lg bg-gray-200" />
            <div className="flex-1">
              <div className="h-8 w-3/4 rounded bg-gray-200" />
              <div className="mt-2 h-5 w-1/2 rounded bg-gray-100" />
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <div className="h-4 w-20 rounded bg-gray-100" />
            <div className="h-4 w-16 rounded bg-gray-100" />
            <div className="h-4 w-24 rounded bg-gray-100" />
          </div>
          <div className="mt-8 space-y-2">
            <div className="h-4 w-full rounded bg-gray-100" />
            <div className="h-4 w-full rounded bg-gray-100" />
            <div className="h-4 w-4/5 rounded bg-gray-100" />
          </div>
          <div className="mt-8 h-12 w-32 rounded-lg bg-gray-200" />
        </div>
      </main>
    </div>
  );
}
