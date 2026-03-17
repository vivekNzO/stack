import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200/80 bg-gradient-soft py-10 pb-safe">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} SakuraStack Jobs. Curated job listings.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm sm:gap-8">
          <Link href="/about" className="font-medium text-gray-500 transition hover:text-accent">
            About
          </Link>
          <Link href="/privacy" className="font-medium text-gray-500 transition hover:text-accent">
            Privacy
          </Link>
          <Link href="/contact" className="font-medium text-gray-500 transition hover:text-accent">
            Contact
          </Link>
          <Link href="/sitemap.xml" className="font-medium text-gray-500 transition hover:text-accent">
            Sitemap
          </Link>
          <Link href="/feed.xml" className="font-medium text-gray-500 transition hover:text-accent">
            RSS
          </Link>
        </nav>
      </div>
    </footer>
  );
}
