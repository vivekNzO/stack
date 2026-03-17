"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { bulkUpdateStatus, bulkDelete } from "./actions";
import { DeleteJobButton } from "./DeleteJobButton";

type JobItem = {
  id: string;
  title: string;
  company: string;
  status: string;
  slug: string | null;
};

type BulkActionType = "expired" | "active" | "delete" | null;

export function AdminJobList({ jobs }: { jobs: JobItem[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingAction, setPendingAction] = useState<BulkActionType>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const allIds = jobs.map((j) => j.id);
  const allSelected = allIds.length > 0 && allIds.every((id) => selected.has(id));
  const someSelected = selected.size > 0;

  function toggleOne(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(allIds));
  }

  function runBulk(fn: () => Promise<{ ok: boolean; error?: string }>, action: BulkActionType) {
    setPendingAction(action);
    startTransition(async () => {
      const result = await fn();
      setPendingAction(null);
      if (result.ok) {
        setSelected(new Set());
        router.refresh();
      } else if (result.error) {
        alert(result.error);
      }
    });
  }

  function handleMarkExpired() {
    const ids = Array.from(selected);
    if (!ids.length) return;
    if (!confirm(`Mark ${ids.length} job(s) as expired?`)) return;
    runBulk(() => bulkUpdateStatus(ids, "expired"), "expired");
  }

  function handleMarkActive() {
    const ids = Array.from(selected);
    if (!ids.length) return;
    runBulk(() => bulkUpdateStatus(ids, "active"), "active");
  }

  function handleBulkDelete() {
    const ids = Array.from(selected);
    if (!ids.length) return;
    if (!confirm(`Permanently delete ${ids.length} job(s)?`)) return;
    runBulk(() => bulkDelete(ids), "delete");
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
      {someSelected && (
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-3 sm:gap-3 sm:px-4">
          <span className="w-full text-sm font-medium text-gray-700 sm:w-auto">
            {selected.size} selected
          </span>
          <button
            type="button"
            onClick={handleMarkExpired}
            disabled={isPending}
            className="min-h-[44px] rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800 hover:bg-amber-100 disabled:opacity-50 sm:py-1.5"
          >
            {isPending && pendingAction === "expired" ? "Updating…" : "Mark expired"}
          </button>
          <button
            type="button"
            onClick={handleMarkActive}
            disabled={isPending}
            className="min-h-[44px] rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-800 hover:bg-green-100 disabled:opacity-50 sm:py-1.5"
          >
            {isPending && pendingAction === "active" ? "Updating…" : "Mark active"}
          </button>
          <button
            type="button"
            onClick={handleBulkDelete}
            disabled={isPending}
            className="min-h-[44px] rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-50 sm:py-1.5"
          >
            {isPending && pendingAction === "delete" ? "Deleting…" : "Delete selected"}
          </button>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            disabled={isPending}
            className="min-h-[44px] text-sm text-gray-500 hover:underline disabled:opacity-50 sm:min-h-0"
          >
            Clear selection
          </button>
        </div>
      )}
      {jobs.length === 0 ? (
        <div className="p-8 text-center text-gray-600 sm:p-12">
          No jobs yet.{" "}
          <Link href="/admin/new" className="font-medium text-accent hover:underline">
            Add your first job
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-gray-200">
          <li className="flex items-center gap-3 border-b border-gray-200 bg-gray-50/80 px-3 py-2 text-left sm:px-4">
            <label className="flex min-h-[44px] cursor-pointer items-center gap-2 sm:min-h-0">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent"
              />
              <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Select all
              </span>
            </label>
          </li>
          {jobs.map((job) => (
            <li
              key={job.id}
              className="flex flex-col gap-3 px-3 py-3 transition hover:bg-gray-50/50 sm:flex-row sm:items-center sm:gap-4 sm:px-4"
            >
              <div className="flex min-w-0 items-start gap-3 sm:flex-1 sm:items-center">
                <input
                  type="checkbox"
                  checked={selected.has(job.id)}
                  onChange={() => toggleOne(job.id)}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 text-accent focus:ring-accent sm:mt-0"
                  aria-label={`Select ${job.title}`}
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={job.slug ? `/jobs/${job.slug}` : `/jobs/${job.id}`}
                    className="font-medium text-gray-900 hover:text-accent"
                  >
                    {job.title}
                  </Link>
                  <p className="truncate text-sm text-gray-500">{job.company}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0 sm:shrink-0">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    job.status === "active"
                      ? "bg-green-100 text-green-800"
                      : job.status === "draft"
                        ? "bg-gray-100 text-gray-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {job.status}
                </span>
                <Link
                  href={`/admin/${job.id}/edit`}
                  className="min-h-[40px] rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:min-h-0 sm:py-1.5"
                >
                  Edit
                </Link>
                <DeleteJobButton jobId={job.id} jobTitle={job.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
