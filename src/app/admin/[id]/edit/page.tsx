import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { JobForm } from "../../JobForm";

export const dynamic = "force-dynamic";

export default async function AdminEditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) notFound();

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/admin" className="mb-6 inline-block text-sm text-accent hover:underline">
          ← Back to admin
        </Link>
        <h1 className="mb-8 text-2xl font-bold text-gray-900">Edit job</h1>
        <div className="rounded-lg border bg-white p-6">
          <JobForm job={job} mode="edit" />
        </div>
      </main>
    </div>
  );
}
