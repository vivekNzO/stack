import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    where: { status: "active" },
    orderBy: { postedAt: "desc" },
  });

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-accent">
            SakuraStack
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/jobs" className="font-medium text-accent">
              Jobs
            </Link>
            <Link href="/saved" className="text-gray-600 hover:text-gray-900">
              Saved
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Sign In
            </Link>
            <Link
              href="/admin"
              className="text-gray-600 hover:text-gray-900"
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Job Opportunities
        </h1>

        {jobs.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
            <p className="text-gray-600">No jobs yet. Add some from the admin!</p>
            <Link
              href="/admin"
              className="mt-4 inline-block text-accent hover:underline"
            >
              Go to Admin →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.slug ?? job.id}`}
                className="block rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {job.title}
                    </h2>
                    <p className="mt-1 text-gray-600">{job.company}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-sm text-gray-500">
                      {job.location && <span>{job.location}</span>}
                      {job.locationType && (
                        <span className="capitalize">{job.locationType}</span>
                      )}
                      {job.employmentType && (
                        <span className="capitalize">{job.employmentType}</span>
                      )}
                      {job.salaryDisplay && (
                        <span>{job.salaryDisplay}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
