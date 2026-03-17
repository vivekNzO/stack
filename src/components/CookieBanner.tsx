"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const STORAGE_KEY = "sakurastack-cookie-consent";

export function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      setAccepted(stored === "true");
    } catch {
      setAccepted(null);
    }
    setMounted(true);
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {}
    setAccepted(true);
  }

  if (!mounted || accepted !== false) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg pb-safe"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-2 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <p className="min-w-0 text-sm text-gray-700">
          We use cookies for sign-in and, if enabled, advertising. See our{" "}
          <Link href="/privacy" className="text-accent hover:underline">
            Privacy policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={accept}
          className="min-h-[44px] shrink-0 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover sm:py-2"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
