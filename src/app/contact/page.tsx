import Link from "next/link";

export const metadata = {
  title: "Contact | SakuraStack Jobs",
  description: "Contact SakuraStack Job Board",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/" className="mb-6 inline-block text-sm text-accent hover:underline">
          ← Home
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Contact</h1>

        <div className="prose prose-gray mt-8 max-w-none">
          <p className="text-gray-700">
            For general inquiries, privacy requests, or to suggest a job listing, please email us at{" "}
            <a
              href="mailto:hello@sakurastack.example.com"
              className="text-accent hover:underline"
            >
              hello@sakurastack.example.com
            </a>
            . Replace with your real contact address when you launch.
          </p>
          <p className="text-gray-700">
            <Link href="/about" className="text-accent hover:underline">
              About us
            </Link>{" "}
            ·{" "}
            <Link href="/privacy" className="text-accent hover:underline">
              Privacy policy
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
