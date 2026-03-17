"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { saveJob, unsaveJob } from "@/app/saved/actions";
import { useToast } from "@/components/Toast";

type Props = {
  jobId: string;
  initialSaved: boolean;
  variant?: "icon" | "text";
  className?: string;
  /** When true, show "Sign in to save" link instead of toggle */
  isGuest?: boolean;
  /** Where to send user after login (for guest link). Default /saved */
  callbackUrl?: string;
};

export function SaveJobButton({
  jobId,
  initialSaved,
  variant = "icon",
  className = "",
  isGuest = false,
  callbackUrl = "/saved",
}: Props) {
  const [saved, setSaved] = useState(initialSaved);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  if (isGuest) {
    const loginUrl = `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`;
    return (
      <Link
        href={loginUrl}
        className={`inline-flex items-center gap-1.5 rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-accent ${className}`}
        title="Sign in to save jobs"
      >
        <HeartOutline className="h-5 w-5" />
        {variant === "text" && <span className="text-sm">Sign in to save</span>}
      </Link>
    );
  }

  function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    startTransition(async () => {
      const result = saved ? await unsaveJob(jobId) : await saveJob(jobId);
      if (result.ok) {
        setSaved(!saved);
        toast(saved ? "Removed from saved" : "Saved", "success");
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      className={`inline-flex items-center gap-1.5 rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-accent disabled:opacity-50 ${className}`}
      title={saved ? "Unsave job" : "Save job"}
      aria-label={saved ? "Unsave job" : "Save job"}
      aria-busy={isPending}
    >
      {isPending ? (
        <Spinner className="h-5 w-5 text-accent" />
      ) : saved ? (
        <HeartFilled className="h-5 w-5 text-accent" />
      ) : (
        <HeartOutline className="h-5 w-5" />
      )}
      {variant === "text" && (
        <span className="text-sm">{isPending ? "Saving…" : saved ? "Saved" : "Save"}</span>
      )}
    </button>
  );
}

function HeartFilled({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function HeartOutline({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function Spinner({ className }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className ?? ""}`} fill="none" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="42 14" />
    </svg>
  );
}
