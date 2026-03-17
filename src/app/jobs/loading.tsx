import { JobCardSkeleton } from "@/components/JobCardSkeleton";
import { AdSlot } from "@/components/AdSlot";

export default function JobsLoading() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 h-9 w-64 animate-pulse rounded bg-gray-200" />
        <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
        <div className="mt-4 h-12 animate-pulse rounded-lg bg-gray-100" />
        <div className="mt-8 flex gap-8">
          <div className="min-w-0 flex-1 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <JobCardSkeleton key={i} />
            ))}
          </div>
          <aside className="hidden w-[300px] shrink-0 lg:block">
            <AdSlot placement="sidebar" />
          </aside>
        </div>
      </main>
    </div>
  );
}
