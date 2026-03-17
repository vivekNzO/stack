"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
      <h1 className="text-xl font-bold text-gray-900">Something went wrong</h1>
      <p className="mt-2 text-gray-500">We couldn’t load this page. Please try again.</p>
      <button
        onClick={reset}
        className="mt-8 rounded-xl bg-accent px-5 py-2.5 font-semibold text-white transition hover:bg-accent-hover"
      >
        Try again
      </button>
    </div>
  );
}
