import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getSavedJobIds } from "@/app/saved/actions";
import { SaveJobButton } from "@/components/SaveJobButton";
import { AdSlot } from "@/components/AdSlot";
import { getPostedAgo } from "@/lib/date";
import { JobsFilters } from "./JobsFilters";
import { SearchBox } from "./SearchBox";
import { Pagination } from "./Pagination";
import { BackToTop } from "@/components/BackToTop";

function SearchEmptyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

export const dynamic = "force-dynamic";

const PAGE_SIZE = 15;

type SearchParams = Promise<{
  q?: string;
  page?: string;
  company?: string;
  locationType?: string;
  location?: string;
  employmentType?: string;
  profile?: string;
  experienceMin?: string;
  salaryMin?: string;
  postedDate?: string;
}>;

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = params.q?.trim().slice(0, 200) || undefined;
  const company = params.company?.trim().slice(0, 150) || undefined;
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const locationType = params.locationType && ["remote", "hybrid", "onsite"].includes(params.locationType) ? params.locationType : undefined;
  const location = params.location?.trim().slice(0, 100) || undefined;
  const employmentType = params.employmentType && ["full-time", "part-time", "contract", "internship", "temporary"].includes(params.employmentType) ? params.employmentType : undefined;
  const profile = params.profile?.trim() || undefined;
  const experienceMin = params.experienceMin != null && params.experienceMin !== "" ? parseInt(params.experienceMin, 10) : undefined;
  const experienceMinValid = experienceMin != null && !Number.isNaN(experienceMin) && experienceMin >= 0 ? experienceMin : undefined;
  const salaryMin = params.salaryMin != null && params.salaryMin !== "" ? parseInt(params.salaryMin, 10) : undefined;
  const salaryMinValid = salaryMin != null && !Number.isNaN(salaryMin) && salaryMin >= 0 ? salaryMin : undefined;
  const postedDate = params.postedDate && ["24h", "7d", "30d"].includes(params.postedDate) ? params.postedDate : undefined;
  const postedSince =
    postedDate === "24h"
      ? new Date(Date.now() - 24 * 60 * 60 * 1000)
      : postedDate === "7d"
        ? new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        : postedDate === "30d"
          ? new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          : undefined;

  const where = {
    status: "active" as const,
    ...(q && {
      OR: [
        { title: { contains: q, mode: "insensitive" as const } },
        { company: { contains: q, mode: "insensitive" as const } },
        { description: { contains: q, mode: "insensitive" as const } },
      ],
    }),
    ...(company && { company: { equals: company, mode: "insensitive" as const } }),
    ...(locationType && { locationType }),
    ...(location && { location: { contains: location, mode: "insensitive" as const } }),
    ...(employmentType && { employmentType }),
    ...(profile && { profile: { equals: profile, mode: "insensitive" as const } }),
    ...(experienceMinValid != null && { experienceMin: { gte: experienceMinValid } }),
    ...(salaryMinValid != null && { salaryMin: { gte: salaryMinValid } }),
    ...(postedSince && { postedAt: { gte: postedSince } }),
  };

  const [totalCount, jobs, session] = await Promise.all([
    prisma.job.count({ where }),
    prisma.job.findMany({
      where,
      orderBy: { postedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    auth(),
  ]);
  type JobItem = (typeof jobs)[number];
  const savedIds = session?.user?.id ? await getSavedJobIds(session.user.id) : [];
  const isGuest = !session?.user;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  const filterValues = {
    q,
    company,
    page,
    locationType,
    location,
    employmentType,
    profile,
    experienceMin: experienceMinValid,
    salaryMin: salaryMinValid,
    postedDate,
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="mb-6 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Job Opportunities
        </h1>

        <JobsFilters current={filterValues} />
        <SearchBox initialQuery={q} currentParams={filterValues} />

        {jobs.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-gray-200 bg-white/90 p-8 text-center shadow-card sm:p-14">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <SearchEmptyIcon className="h-8 w-8" />
            </div>
            <p className="text-lg font-medium text-gray-700">No jobs match your filters</p>
            <p className="mt-1 text-gray-500">Try broadening your search or clear filters to see all jobs.</p>
            <Link href="/jobs" className="mt-6 inline-block rounded-xl bg-accent px-5 py-2.5 font-medium text-white hover:bg-accent-hover">
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:gap-8">
            <div className="min-w-0 flex-1 space-y-4">
              {jobs.map((job: JobItem, index) => (
                <div key={job.id}>
                  {index >= 4 && (index - 4) % 6 === 0 && (
                    <AdSlot placement="in-feed" />
                  )}
                  <div className="group flex flex-col gap-3 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-card transition hover:border-accent/20 hover:shadow-card-hover sm:flex-row sm:items-start sm:gap-4 sm:p-6 sm:hover:-translate-y-0.5">
                    <div className="min-w-0 flex-1">
                      <Link href={`/jobs/${job.slug ?? job.id}`}>
                        <h2 className="text-base font-semibold text-gray-900 group-hover:text-accent sm:text-lg">
                          {job.title}
                        </h2>
                      </Link>
                      <p className="mt-1 text-gray-600">
                        <Link
                          href={`/jobs?company=${encodeURIComponent(job.company)}`}
                          className="hover:text-accent hover:underline"
                        >
                          {job.company}
                        </Link>
                      </p>
                      <Link href={`/jobs/${job.slug ?? job.id}`} className="block">
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-500">
                          {job.location && <span>{job.location}</span>}
                          {job.locationType && (
                            <span className="rounded-md bg-gray-100 px-2 py-0.5 capitalize text-gray-600">{job.locationType}</span>
                          )}
                          {job.employmentType && (
                            <span className="rounded-md bg-gray-100 px-2 py-0.5 capitalize text-gray-600">{job.employmentType}</span>
                          )}
                          {job.profile && <span className="rounded-md bg-accent/10 px-2 py-0.5 text-accent-hover">{job.profile}</span>}
                          {job.salaryDisplay && job.showSalary && (
                            <span className="font-medium text-gray-600">{job.salaryDisplay}</span>
                          )}
                          <span className="text-gray-400">{getPostedAgo(job.postedAt)}</span>
                        </div>
                      </Link>
                    </div>
                    <div className="shrink-0 sm:pt-0">
                      <SaveJobButton
                        jobId={job.id}
                        initialSaved={savedIds.includes(job.id)}
                        isGuest={isGuest}
                        callbackUrl="/jobs"
                        className="min-h-[44px] min-w-[44px]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <aside className="hidden w-[300px] shrink-0 lg:block">
              <AdSlot placement="sidebar" />
            </aside>
          </div>
        )}

        {jobs.length > 0 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalCount={totalCount}
            pageSize={PAGE_SIZE}
          />
        )}
        <BackToTop />
      </main>
    </div>
  );
}
