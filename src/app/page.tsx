import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getPostedAgo } from "@/lib/date";

const FEATURED_COUNT = 6;
const QUICK_FILTERS = [
  { label: "Remote", href: "/jobs?locationType=remote" },
  { label: "Hybrid", href: "/jobs?locationType=hybrid" },
  { label: "Frontend", href: "/jobs?profile=Frontend" },
  { label: "Backend", href: "/jobs?profile=Backend" },
  { label: "Full Stack", href: "/jobs?profile=Full%20Stack" },
  { label: "Last 7 days", href: "/jobs?postedDate=7d" },
];

export default async function HomePage() {
  const featured = await prisma.job.findMany({
    where: { status: "active" },
    orderBy: { postedAt: "desc" },
    take: FEATURED_COUNT,
  });

  return (
    <div className="min-h-screen">
      {/* Hero — soft gradient + subtle grid */}
      <section className="relative overflow-hidden rounded-b-3xl bg-gradient-hero bg-grid-soft px-4 pb-20 pt-16 sm:pb-28 sm:pt-24 md:rounded-b-[2rem] md:pb-32 md:pt-28">
        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl">
            Find Your{" "}
            <span className="bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
              Dream Job
            </span>
          </h1>
          <p className="mt-4 text-base text-gray-600 sm:mt-5 sm:text-lg md:text-xl">
            Explore opportunities curated for you. Clean, simple, effective.
          </p>
          <div className="mt-8 sm:mt-10">
            <Link
              href="/jobs"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover hover:shadow-accent/30 hover:-translate-y-0.5"
            >
              Browse All Jobs
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick filters */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">Popular filters</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_FILTERS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-card ring-1 ring-gray-200/90 transition hover:scale-[1.02] hover:bg-accent hover:text-white hover:ring-accent hover:shadow-card-hover"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured jobs */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <h2 className="mb-6 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">Featured jobs</h2>
        {featured.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white/90 py-16 text-center shadow-card">
            <p className="text-gray-500">No jobs yet. Check back soon or</p>
            <Link href="/jobs" className="mt-3 inline-block font-medium text-accent hover:text-accent-hover hover:underline">
              browse all jobs
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.slug ?? job.id}`}
                className="group flex flex-col rounded-2xl border border-gray-200/80 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-accent/20 hover:shadow-card-hover"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-accent">{job.title}</h3>
                <p className="mt-1.5 text-gray-600">{job.company}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-500">
                  {job.locationType && (
                    <span className="rounded-md bg-gray-100 px-2 py-0.5 capitalize text-gray-600">{job.locationType}</span>
                  )}
                  {job.employmentType && (
                    <span className="rounded-md bg-gray-100 px-2 py-0.5 capitalize text-gray-600">{job.employmentType}</span>
                  )}
                  {job.salaryDisplay && job.showSalary && (
                    <span className="font-medium text-gray-600">{job.salaryDisplay}</span>
                  )}
                  <span className="text-gray-400">{getPostedAgo(job.postedAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
        {featured.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-accent bg-transparent px-5 py-2.5 font-semibold text-accent transition hover:bg-accent hover:text-white"
            >
              View all jobs
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
