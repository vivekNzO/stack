import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export const dynamic = "force-dynamic";

export default async function SavedPage() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return (
      <div className="min-h-screen">
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">Saved Jobs</h1>
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white/90 p-8 text-center shadow-card sm:p-12">
            <p className="text-gray-600">
              Sign in to save jobs and see them here.
            </p>
            <Link
              href={`/login?callbackUrl=${encodeURIComponent("/saved")}`}
              className="mt-4 inline-block text-accent hover:underline"
            >
              Sign in with Google or GitHub →
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const saved = await prisma.savedJob.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { job: true },
  });
  const jobs = saved.map((s) => s.job).filter((j) => j.status === "active");

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">Saved Jobs</h1>

        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white/90 p-8 text-center shadow-card sm:p-14">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
              <HeartIcon className="h-8 w-8" />
            </div>
            <p className="text-lg font-medium text-gray-700">No saved jobs yet</p>
            <p className="mt-1 text-gray-500">Browse jobs and tap the heart to save them here.</p>
            <Link href="/jobs" className="mt-6 inline-block rounded-xl bg-accent px-5 py-2.5 font-medium text-white hover:bg-accent-hover">
              Browse jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-card transition hover:border-accent/20 hover:shadow-card-hover sm:p-6"
              >
                <Link href={`/jobs/${job.slug ?? job.id}`}>
                  <h2 className="text-lg font-semibold text-gray-900 hover:text-accent">
                    {job.title}
                  </h2>
                </Link>
                <Link
                  href={`/jobs?company=${encodeURIComponent(job.company)}`}
                  className="mt-1 block text-gray-600 hover:text-accent hover:underline"
                >
                  {job.company}
                </Link>
                <Link href={`/jobs/${job.slug ?? job.id}`} className="block">
                  <div className="mt-2 flex flex-wrap gap-2 text-sm text-gray-500">
                    {job.location && <span>{job.location}</span>}
                    {job.locationType && (
                      <span className="capitalize">{job.locationType}</span>
                    )}
                    {job.employmentType && (
                      <span className="capitalize">{job.employmentType}</span>
                    )}
                    {job.salaryDisplay && job.showSalary && (
                      <span>{job.salaryDisplay}</span>
                    )}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
