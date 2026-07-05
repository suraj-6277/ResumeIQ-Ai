import Link from "next/link";
import { ArrowRight, BrainCircuit, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";

const featureRows = [
  {
    title: "AI resume review",
    description: "Instant feedback on clarity, structure, ATS readiness, and executive storytelling.",
  },
  {
    title: "Smart job matching",
    description: "Compare your profile to target roles and surface the exact skills you should add.",
  },
  {
    title: "Interview readiness",
    description: "Generate tailored mock interviews and receive rubric-based coaching with confidence scoring.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_30%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] text-zinc-950 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.18),_transparent_30%),linear-gradient(135deg,_#09090b,_#111827)] dark:text-white">
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300/70 bg-white/70 px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
              <Sparkles className="h-4 w-4 text-violet-500" />
              AI career coaching for ambitious professionals
            </div>
            <h1 className="mt-8 text-5xl font-semibold tracking-tight sm:text-6xl">
              Turn your experience into a premium career edge.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              ResumeIQ AI helps developers and professionals improve their resumes, optimize ATS score, track applications, prepare for interviews, generate cover letters, and receive personalized AI guidance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/auth/sign-in" className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-3 font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
                Create account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#features" className="rounded-full border border-zinc-300 px-5 py-3 font-medium text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white">
                Explore platform
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Secure by design</div>
              <div className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-sky-500" /> Measurable growth</div>
              <div className="flex items-center gap-2"><BrainCircuit className="h-4 w-4 text-violet-500" /> Gemini-powered insights</div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_40px_200px_-60px_rgba(15,23,42,0.8)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
            <div className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Live product snapshot</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["Resume Score", "86/100"],
                  ["ATS Score", "92/100"],
                  ["Application Success", "63%"],
                  ["Interview Conversion", "41%"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
                    <p className="mt-2 text-2xl font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Platform modules</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Built for serious career growth, not generic resume tips.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featureRows.map((feature) => (
              <div key={feature.title} className="rounded-[1.5rem] border border-white/70 bg-white/70 p-6 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/70">
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
