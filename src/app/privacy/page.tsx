import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | SakuraStack Jobs",
  description: "Privacy policy for SakuraStack Job Board",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/" className="mb-6 inline-block text-sm text-accent hover:underline">
          ← Home
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="mt-2 text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="prose prose-gray mt-8 max-w-none">
          <h2 className="text-xl font-semibold text-gray-900">Information we collect</h2>
          <p className="text-gray-700">
            When you sign in with Google or GitHub, we receive your name, email address, and profile
            image from the provider. We use this only to identify your account and to associate
            saved jobs with you. We do not share this information with third parties for marketing.
          </p>

          <h2 className="mt-6 text-xl font-semibold text-gray-900">Saved jobs</h2>
          <p className="text-gray-700">
            If you save job listings, we store the association between your account and those jobs
            on our servers. You can remove saved jobs at any time.
          </p>

          <h2 className="mt-6 text-xl font-semibold text-gray-900">Cookies and ads</h2>
          <p className="text-gray-700">
            We use cookies for authentication (sign-in session). If we show advertising, our ad
            partners may use cookies for measurement and targeting. You can control cookies through
            your browser settings. In the EU/UK, we may show a consent banner before loading
            non-essential cookies.
          </p>

          <h2 className="mt-6 text-xl font-semibold text-gray-900">Data retention</h2>
          <p className="text-gray-700">
            We retain your account and saved-job data until you sign out and request deletion, or we
            remove the service.
          </p>

          <h2 className="mt-6 text-xl font-semibold text-gray-900">Contact</h2>
          <p className="text-gray-700">
            For privacy questions or to request deletion of your data, please use our{" "}
            <Link href="/contact" className="text-accent hover:underline">
              contact page
            </Link>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
