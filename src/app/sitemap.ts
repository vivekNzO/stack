import { prisma } from "@/lib/prisma";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sakurastack.example.com";

export default async function sitemap(): Promise<Array<{ url: string; lastModified?: Date }>> {
  const jobs = await prisma.job.findMany({
    where: { status: "active", slug: { not: null } },
    select: { slug: true, updatedAt: true },
  });

  const jobUrls = jobs.map((j) => ({
    url: `${baseUrl}/jobs/${j.slug}`,
    lastModified: j.updatedAt,
  }));

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/jobs`, lastModified: new Date() },
    { url: `${baseUrl}/saved`, lastModified: new Date() },
    { url: `${baseUrl}/login`, lastModified: new Date() },
    ...jobUrls,
  ];
}
