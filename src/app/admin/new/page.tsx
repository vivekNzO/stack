import Link from "next/link";
import { JobForm } from "../JobForm";

export default function AdminNewJobPage() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/admin" className="mb-6 inline-block text-sm text-accent hover:underline">
          ← Back to admin
        </Link>
        <h1 className="mb-8 text-2xl font-bold text-gray-900">Add new job</h1>
        <div className="rounded-lg border bg-white p-6">
          <JobForm mode="create" />
        </div>
      </main>
    </div>
  );
}
