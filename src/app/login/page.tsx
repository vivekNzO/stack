import Link from "next/link";
import { LoginForm } from "./LoginForm";
import { OAuthButtons } from "./OAuthButtons";

type Props = { searchParams: Promise<{ callbackUrl?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { callbackUrl } = await searchParams;
  const redirectTo = callbackUrl ?? "/saved";
  const isAdminCallback = redirectTo.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-20">
      <div className="w-full max-w-md rounded-2xl border border-gray-200/80 bg-white p-8 shadow-card-hover">
        <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>
        <p className="mt-1 text-gray-600">
          Sign in to save jobs and access your Saved list.
        </p>

        <OAuthButtons callbackUrl={redirectTo} />

        {isAdminCallback && (
          <>
            <div className="my-6 border-t border-gray-200 pt-6">
              <p className="text-sm font-medium text-gray-700">Admin sign in</p>
              <p className="mt-0.5 text-sm text-gray-500">
                Use the admin password to manage jobs.
              </p>
              <LoginForm callbackUrl={redirectTo} />
            </div>
          </>
        )}

        <Link
          href="/jobs"
          className="mt-6 block text-center text-accent hover:underline"
        >
          ← Back to jobs
        </Link>
      </div>
    </div>
  );
}
