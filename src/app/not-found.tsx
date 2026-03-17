import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
      <h1 className="text-6xl font-bold text-gray-200">404</h1>
      <p className="mt-2 text-xl font-medium text-gray-900">Page not found</p>
      <p className="mt-1 text-gray-500">The page you’re looking for doesn’t exist or was moved.</p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-xl bg-accent px-5 py-2.5 font-semibold text-white transition hover:bg-accent-hover"
        >
          Go home
        </Link>
        <Link
          href="/jobs"
          className="rounded-xl border-2 border-gray-200 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Browse jobs
        </Link>
      </div>
    </div>
  );
}
