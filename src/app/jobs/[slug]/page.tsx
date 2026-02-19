import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await prisma.job.findFirst({
    where:
      slug.length === 36 && slug.includes("-")
        ? { id: slug }
        : { slug, status: "active" },
  });

  if (!job) notFound();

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
            <Link href="/saved" className="text-gray-600 hover:text-gray-900">
              Saved
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link
          href="/jobs"
          className="mb-6 inline-block text-sm text-accent hover:underline"
        >
          ← Back to jobs
        </Link>

        <article className="rounded-lg border bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
          <p className="mt-2 text-lg text-gray-600">{job.company}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-500">
            {job.location && <span>{job.location}</span>}
            {job.locationType && (
              <span className="capitalize">{job.locationType}</span>
            )}
            {job.employmentType && (
              <span className="capitalize">{job.employmentType}</span>
            )}
            {job.profile && <span>{job.profile}</span>}
            {job.salaryDisplay && job.showSalary && (
              <span>{job.salaryDisplay}</span>
            )}
          </div>

          <div className="mt-8 whitespace-pre-wrap text-gray-700">
            {job.description}
          </div>

          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white hover:bg-accent-hover"
          >
            Apply Now →
          </a>
        </article>
      </main>
    </div>
  );
}
