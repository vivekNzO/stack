import Link from "next/link";

export default function AdminPage() {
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
            <Link href="/admin" className="font-medium text-accent">
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Admin Panel
        </h1>
        <div className="rounded-lg border bg-white p-8">
          <p className="text-gray-600">
            Auth coming soon. For now, add jobs via Prisma Studio or seed script.
          </p>
          <p className="mt-4">
            <code className="rounded bg-gray-100 px-2 py-1 text-sm">
              npm run db:studio
            </code>
          </p>
        </div>
      </main>
    </div>
  );
}
