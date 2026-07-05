import Link from "next/link";
import { Sparkles } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/70 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-lg dark:bg-white dark:text-zinc-950">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.2em] text-zinc-500 uppercase dark:text-zinc-400">
              ResumeIQ AI
            </div>
            <div className="text-lg font-semibold text-zinc-950 dark:text-white">Your AI Career Coach</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-300">
          <Link href="#features" className="transition hover:text-zinc-950 dark:hover:text-white">
            Products
          </Link>
          <Link href="#insights" className="transition hover:text-zinc-950 dark:hover:text-white">
            Insights
          </Link>
          <Link href="/auth/sign-in" className="rounded-full border border-zinc-300 px-4 py-2 transition hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:hover:border-white dark:hover:text-white">
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
