"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
};

export function Pagination({ currentPage, totalPages, totalCount, pageSize }: Props) {
  const searchParams = useSearchParams();
  const base = searchParams?.toString() || "";
  const params = new URLSearchParams(base);

  function pageUrl(page: number) {
    if (page <= 1) params.delete("page");
    else params.set("page", String(page));
    const s = params.toString();
    return s ? `/jobs?${s}` : "/jobs";
  }

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalCount);

  if (totalPages <= 1 && totalCount > 0) {
    return (
      <p className="mt-6 text-center text-sm text-gray-500">
        Showing {totalCount} job{totalCount === 1 ? "" : "s"}
      </p>
    );
  }

  if (totalCount === 0) return null;

  return (
    <nav className="mt-8 flex flex-col items-center gap-4 px-2" aria-label="Pagination">
      <p className="text-center text-sm text-gray-500">
        Showing <span className="font-medium text-gray-700">{start}</span>–
        <span className="font-medium text-gray-700">{end}</span> of{" "}
        <span className="font-medium text-gray-700">{totalCount}</span> jobs
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {currentPage > 1 ? (
          <Link
            href={pageUrl(currentPage - 1)}
            className="min-h-[44px] min-w-[44px] rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:px-4"
          >
            Previous
          </Link>
        ) : (
          <span className="min-h-[44px] rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-400 sm:px-4">
            Previous
          </span>
        )}
        <span className="flex flex-wrap items-center justify-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2)
            .reduce<number[]>((acc, p) => {
              if (acc.length && p - acc[acc.length - 1] > 1) acc.push(-1); // ellipsis
              acc.push(p);
              return acc;
            }, [])
            .map((p) =>
              p === -1 ? (
                <span key="ellipsis" className="px-2 text-gray-400">
                  …
                </span>
              ) :               p === currentPage ? (
                <span
                  key={p}
                  className="flex h-9 min-w-[36px] items-center justify-center rounded-lg bg-accent px-2 font-medium text-white sm:w-9"
                >
                  {p}
                </span>
              ) : (
                <Link
                  key={p}
                  href={pageUrl(p)}
                  className="flex h-9 min-w-[36px] items-center justify-center rounded-lg border border-gray-300 bg-white px-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:w-9"
                >
                  {p}
                </Link>
              )
            )}
        </span>
        {currentPage < totalPages ? (
          <Link
            href={pageUrl(currentPage + 1)}
            className="min-h-[44px] min-w-[44px] rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:px-4"
          >
            Next
          </Link>
        ) : (
          <span className="min-h-[44px] rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-400 sm:px-4">
            Next
          </span>
        )}
      </div>
    </nav>
  );
}
