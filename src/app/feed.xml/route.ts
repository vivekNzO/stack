import { prisma } from "@/lib/prisma";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sakurastack.example.com";

export async function GET() {
  const jobs = await prisma.job.findMany({
    where: { status: "active" },
    orderBy: { postedAt: "desc" },
    take: 50,
  });

  const items = jobs
    .map(
      (job) => {
        const slug = job.slug ?? job.id;
        const url = `${baseUrl}/jobs/${slug}`;
        const title = `${job.title} at ${job.company}`;
        const desc = job.description.slice(0, 500).replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const date = job.postedAt.toISOString();
        return `  <item>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(url)}</link>
    <guid isPermaLink="true">${escapeXml(url)}</guid>
    <description><![CDATA[${desc}…]]></description>
    <pubDate>${date}</pubDate>
  </item>`;
      }
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>SakuraStack Jobs</title>
    <link>${baseUrl}</link>
    <description>Curated job listings</description>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toISOString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=900, s-maxage=900",
    },
  });
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
