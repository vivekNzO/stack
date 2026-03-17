import Link from "next/link";

export const metadata = {
  title: "About | SakuraStack Jobs",
  description: "About SakuraStack Job Board",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/" className="mb-6 inline-block text-sm text-accent hover:underline">
          ← Home
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">About SakuraStack Jobs</h1>

        <div className="prose prose-gray mt-8 max-w-none">
          <p className="text-lg text-gray-700">
            SakuraStack Jobs is a manually curated job board. We list roles that we believe are
            worth your time—clear descriptions, real companies, and direct apply links.
          </p>
          <p className="text-gray-700">
            You can browse and apply without signing in. If you create an account (via Google or
            GitHub), you can save jobs to a list and come back to them later.
          </p>
          <p className="text-gray-700">
            We don’t scrape the web or resell your data. Jobs are added and updated by our team.
          </p>
          <p className="text-gray-700">
            <Link href="/jobs" className="text-accent hover:underline">
              Browse jobs
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-accent hover:underline">
              get in touch
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
