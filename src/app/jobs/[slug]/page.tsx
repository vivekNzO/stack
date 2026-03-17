import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getSavedJobIds } from "@/app/saved/actions";
import { SaveJobButton } from "@/components/SaveJobButton";
import { ShareJobButton } from "@/components/ShareJobButton";
import { getPostedAgo } from "@/lib/date";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await prisma.job.findFirst({
    where:
      slug.length === 36 && slug.includes("-")
        ? { id: slug }
        : { slug, status: "active" },
  });
  if (!job) return { title: "Job not found" };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sakurastack.example.com";
  const jobUrl = `${baseUrl}/jobs/${job.slug ?? job.id}`;
  const title = `${job.title} at ${job.company} | SakuraStack Jobs`;
  const description =
    job.description.slice(0, 160).replace(/\s+/g, " ").trim() + (job.description.length > 160 ? "…" : "");
  const defaultOgImage = `${baseUrl}/og-default`;
  const ogImage = job.featureImage || defaultOgImage;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: jobUrl,
      images: [{ url: ogImage, alt: job.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = await prisma.job.findFirst({
    where:
      slug.length === 36 && slug.includes("-")
        ? { id: slug }
        : { slug, status: "active" },
  });

  if (!job) notFound();

  const relatedWhere =
    job.profile || job.company
      ? {
          status: "active" as const,
          id: { not: job.id },
          OR: [
            ...(job.profile ? [{ profile: { equals: job.profile, mode: "insensitive" as const } }] : []),
            ...(job.company ? [{ company: { equals: job.company, mode: "insensitive" as const } }] : []),
          ],
        }
      : { status: "active" as const, id: { not: job.id } };

  const [session, related] = await Promise.all([
    auth(),
    prisma.job.findMany({
      where: relatedWhere,
      orderBy: { postedAt: "desc" },
      take: 4,
    }),
  ]);
  const savedIds = session?.user?.id ? await getSavedJobIds(session.user.id) : [];
  const isGuest = !session?.user;
  const currentUrl = `/jobs/${job.slug ?? job.id}`;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sakurastack.example.com";
  const jobUrl = `${baseUrl}${currentUrl}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.postedAt.toISOString(),
    validThrough: job.validThrough?.toISOString(),
    employmentType: job.employmentType || undefined,
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
      sameAs: job.companyWebsite || undefined,
      logo: job.companyLogo || undefined,
    },
    jobLocation: job.location
      ? {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressLocality: job.location },
        }
      : undefined,
    applicantLocationRequirements:
      job.locationType === "remote"
        ? { "@type": "Country", name: "Anywhere" }
        : undefined,
    directApply: true,
    url: jobUrl,
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/jobs"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-accent transition hover:text-accent-hover hover:underline"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to jobs
        </Link>

        <article className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-card">
          {job.featureImage && (
            <div className="relative h-52 w-full bg-gray-100 md:h-64">
              <Image
                src={job.featureImage}
                alt=""
                fill
                className="object-cover"
                unoptimized
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          )}
          <div className="p-5 sm:p-8 md:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {job.companyLogo && (
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                  <Image
                    src={job.companyLogo}
                    alt=""
                    fill
                    className="object-contain p-1"
                    unoptimized
                    sizes="64px"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl md:text-3xl">{job.title}</h1>
                  <SaveJobButton
                    jobId={job.id}
                    initialSaved={savedIds.includes(job.id)}
                    isGuest={isGuest}
                    variant="text"
                    callbackUrl={currentUrl}
                  />
                </div>
                <p className="mt-2 text-lg text-gray-600">
                <Link
                  href={`/jobs?company=${encodeURIComponent(job.company)}`}
                  className="hover:text-accent hover:underline"
                >
                  {job.company}
                </Link>
              </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-gray-500">
              {job.location && <span className="rounded-md bg-gray-100 px-2.5 py-1 text-gray-600">{job.location}</span>}
              {job.locationType && (
                <span className="rounded-md bg-gray-100 px-2.5 py-1 capitalize text-gray-600">{job.locationType}</span>
              )}
              {job.employmentType && (
                <span className="rounded-md bg-gray-100 px-2.5 py-1 capitalize text-gray-600">{job.employmentType}</span>
              )}
              {job.profile && (
                <span className="rounded-md bg-accent/10 px-2.5 py-1 font-medium text-accent-hover">{job.profile}</span>
              )}
              {job.salaryDisplay && job.showSalary && (
                <span className="font-medium text-gray-600">{job.salaryDisplay}</span>
              )}
              <span className="text-gray-400">{getPostedAgo(job.postedAt)}</span>
            </div>

            <div className="mt-8 break-words whitespace-pre-wrap text-gray-700 leading-relaxed">
              {job.description}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover hover:shadow-accent/30 hover:-translate-y-0.5 sm:min-h-0"
              >
                Apply Now
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <ShareJobButton url={jobUrl} title={`${job.title} at ${job.company}`} className="min-h-[48px] justify-center sm:min-h-0" />
              {job.sourceUrl && (
                <a
                  href={job.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50 sm:min-h-0"
                >
                  View original
                </a>
              )}
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-12 sm:mt-14">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-gray-900 sm:text-xl">Related jobs</h2>
            <ul className="space-y-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/jobs/${r.slug ?? r.id}`}
                    className="block rounded-2xl border border-gray-200/80 bg-white p-4 shadow-card transition hover:border-accent/20 hover:shadow-card-hover"
                  >
                    <span className="font-medium text-gray-900">{r.title}</span>
                    <span className="text-gray-500">
                      {" · "}
                      <Link href={`/jobs?company=${encodeURIComponent(r.company)}`} className="hover:text-accent hover:underline">
                        {r.company}
                      </Link>
                    </span>
                    <div className="mt-1 text-sm text-gray-500">
                      {r.locationType && <span className="capitalize">{r.locationType}</span>}
                      {r.locationType && r.employmentType && " · "}
                      {r.employmentType && <span className="capitalize">{r.employmentType}</span>}
                      {" · "}
                      {getPostedAgo(r.postedAt)}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
