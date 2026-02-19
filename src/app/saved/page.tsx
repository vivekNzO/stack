import Link from "next/link";

export default function SavedPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-accent">
            SakuraStack
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/jobs" className="text-gray-600 hover:text-gray-900">
              Jobs
            </Link>
            <Link href="/saved" className="font-medium text-accent">
              Saved
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Saved Jobs
        </h1>
        <div className="rounded-lg border border-dashed bg-gray-50 p-12 text-center">
          <p className="text-gray-600">
            No saved jobs yet. Sign in to save jobs you like.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-block text-accent hover:underline"
          >
            Sign in to save jobs →
          </Link>
        </div>
      </main>
    </div>
  );
}
