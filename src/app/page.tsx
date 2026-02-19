import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-accent">
            SakuraStack
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/jobs" className="text-gray-600 hover:text-gray-900">
              Jobs
            </Link>
            <Link href="/saved" className="text-gray-600 hover:text-gray-900">
              Saved
            </Link>
            <Link
              href="/login"
              className="text-gray-600 hover:text-gray-900"
            >
              Sign In
            </Link>
            <Link
              href="/jobs"
              className="rounded-lg bg-accent px-4 py-2 font-medium text-white hover:bg-accent-hover"
            >
              Browse Jobs
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Find Your{" "}
            <span className="text-accent">Dream Job</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Explore opportunities curated for you. Clean, simple, effective.
          </p>
          <div className="mt-10">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-lg font-medium text-white hover:bg-accent-hover"
            >
              Browse All Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
