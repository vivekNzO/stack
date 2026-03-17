"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function SearchBox({
  initialQuery,
}: {
  initialQuery?: string;
  currentParams: { q?: string; locationType?: string; employmentType?: string; profile?: string; experienceMin?: number };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function buildUrl(q: string): string {
    const p = new URLSearchParams(searchParams?.toString() || "");
    if (q.trim()) p.set("q", q.trim());
    else p.delete("q");
    const s = p.toString();
    return s ? `/jobs?${s}` : "/jobs";
  }

  return (
    <form
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const input = form.querySelector('input[name="q"]') as HTMLInputElement;
        if (input) router.push(buildUrl(input.value));
      }}
    >
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:gap-2">
        <input
          type="search"
          name="q"
          defaultValue={initialQuery}
          placeholder="Search jobs by title, company…"
          className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 shadow-sm transition placeholder:text-gray-400 focus:border-accent focus:ring-2 focus:ring-accent/20 sm:py-2.5"
          aria-label="Search jobs"
        />
        <button
          type="submit"
          className="min-h-[44px] shrink-0 rounded-xl bg-accent px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-accent-hover hover:shadow-md sm:py-2.5"
        >
          Search
        </button>
      </div>
    </form>
  );
}
