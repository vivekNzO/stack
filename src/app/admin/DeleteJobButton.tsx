"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteJobFormAction } from "./actions";

export function DeleteJobButton({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm(`Delete "${jobTitle}"?`)) return;
    startTransition(async () => {
      const formData = new FormData();
      formData.set("id", jobId);
      const result = await deleteJobFormAction(formData);
      if (result.ok) router.refresh();
      else if (result.error) alert(result.error);
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="rounded border border-red-200 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
