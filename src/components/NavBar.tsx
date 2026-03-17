"use client";

import Link from "next/link";
import { useState } from "react";
import type { Session } from "next-auth";

type Props = { session: Session | null };

export function NavBar({ session }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <>
      <Link
        href="/jobs"
        className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 md:py-2"
        onClick={() => setMobileOpen(false)}
      >
        Jobs
      </Link>
      <Link
        href="/saved"
        className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 md:py-2"
        onClick={() => setMobileOpen(false)}
      >
        Saved
      </Link>
      {session?.user ? (
        <>
          <span className="mx-2 border-l border-gray-200 pl-2 text-sm text-gray-500 md:max-w-[140px] md:truncate">
            {session.user.name ?? session.user.email ?? "Signed in"}
          </span>
          <Link
            href="/api/auth/signout?callbackUrl=/"
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 md:py-2"
            onClick={() => setMobileOpen(false)}
          >
            Sign out
          </Link>
        </>
      ) : (
        <Link
          href="/login"
          className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 md:py-2"
          onClick={() => setMobileOpen(false)}
        >
          Sign In
        </Link>
      )}
      <Link
        href="/admin"
        className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 md:py-2"
        onClick={() => setMobileOpen(false)}
      >
        Admin
      </Link>
      <Link
        href="/jobs"
        className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-hover hover:shadow-md md:py-2"
        onClick={() => setMobileOpen(false)}
      >
        Browse Jobs
      </Link>
    </>
  );

  return (
    <>
      {/* Desktop */}
      <nav className="hidden items-center gap-1 md:flex">{navContent}</nav>

      {/* Mobile: hamburger + panel — min touch target 44px */}
      <div className="flex items-center md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="-mr-2 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/20 md:hidden"
            aria-hidden
            onClick={() => setMobileOpen(false)}
          />
          <nav
            className="absolute left-0 right-0 top-full z-50 flex max-h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto border-b border-gray-200 bg-white p-4 pb-[env(safe-area-inset-bottom)] shadow-lg md:hidden"
            aria-label="Mobile menu"
          >
            {navContent}
          </nav>
        </>
      )}
    </>
  );
}
