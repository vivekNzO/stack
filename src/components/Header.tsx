import Link from "next/link";
import { auth } from "@/auth";
import { NavBar } from "./NavBar";

export async function Header() {
  const session = await auth();
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/80 backdrop-blur-md supports-[padding:env(safe-area-inset-top)]:pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-accent transition hover:text-accent-hover sm:text-xl"
        >
          SakuraStack
        </Link>
        <NavBar session={session} />
      </div>
    </header>
  );
}
