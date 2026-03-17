import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminJobList } from "./AdminJobList";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const jobs = await prisma.job.findMany({
    orderBy: { postedAt: "desc" },
    select: { id: true, title: true, company: true, status: true, slug: true },
  });

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Admin Panel</h1>
          <Link
            href="/admin/new"
            className="rounded-xl bg-accent px-5 py-2.5 font-medium text-white shadow-lg shadow-accent/20 transition hover:bg-accent-hover"
          >
            Add job
          </Link>
        </div>

        <AdminJobList jobs={jobs} />
      </main>
    </div>
  );
}
