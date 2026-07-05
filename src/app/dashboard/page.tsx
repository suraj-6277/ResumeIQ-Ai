"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, FileText, MessageSquareText, Sparkles, TrendingUp, Wand2 } from "lucide-react";
import { getSession, clearSession, getUserState } from "@/lib/auth";
import type { UserProfile } from "@/types";
import { MetricCard } from "@/components/ui/metric-card";

type ActivityItem = {
  title: string;
  detail: string;
  timestamp: number;
};

const defaultActivities: ActivityItem[] = [
  { title: "Resume review completed", detail: "ATS compatibility improved by 12%", timestamp: Date.now() - 8 * 60 * 1000 },
  { title: "Interview prep generated", detail: "6 company-specific questions added", timestamp: Date.now() - 34 * 60 * 1000 },
  { title: "Job tracker updated", detail: "2 applications moved to interview stage", timestamp: Date.now() - 60 * 60 * 1000 },
];

function formatRelativeTime(timestamp: number) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  return `${days} day ago`;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [analysis, setAnalysis] = useState<{ score: number; atsScore: number; suggestions: string[] } | null>(null);
  const [activityFeed, setActivityFeed] = useState<ActivityItem[]>(defaultActivities);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/auth/sign-in");
      return;
    }
    setUser(session);

    const saved = getUserState<{ score: number; atsScore: number; suggestions: string[] }>("resumeiq-analysis", session);
    if (saved) {
      setAnalysis(saved);
    }

    const savedActivities = getUserState<ActivityItem[]>("resumeiq-activity", session);
    if (savedActivities) {
      setActivityFeed(savedActivities.sort((a, b) => b.timestamp - a.timestamp));
    }

    const interval = window.setInterval(() => {
      setActivityFeed((current) => [...current]);
    }, 60000);

    return () => window.clearInterval(interval);
  }, [router]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-6 py-8 text-zinc-950 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.16),_transparent_28%),linear-gradient(135deg,_#09090b,_#111827)] dark:text-white lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Career workspace</p>
            <h1 className="mt-2 text-3xl font-semibold">Welcome back, {user.name}</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Your next move is clearer with targeted AI coaching and resume performance insights.</p>
          </div>
          <div className="flex gap-3">
            <button className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:border-zinc-950 dark:border-zinc-700 dark:hover:border-white">
              Export report
            </button>
            <button
              onClick={() => {
                clearSession();
                router.push("/");
              }}
              className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Sign out
            </button>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-4">
          <MetricCard label="Resume score" value={analysis ? `${analysis.score}/100` : "86/100"} detail="Strong formatting and impact narrative" trend="+8%" />
          <MetricCard label="ATS score" value={analysis ? `${analysis.atsScore}/100` : "92/100"} detail="Keyword coverage is healthy" trend="+11%" />
          <MetricCard label="Applications" value="24" detail="8 interviews scheduled" trend="+3" />
          <MetricCard label="Interviews" value="6" detail="3 pending feedback loops" trend="+2" />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">AI suggestions</p>
                <h2 className="mt-2 text-xl font-semibold">Resume improvement engine</h2>
              </div>
              <div className="rounded-full bg-violet-500/10 p-3 text-violet-600 dark:text-violet-300">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {(analysis?.suggestions ?? [
                "Add quantified impact from your current product role to improve credibility.",
                "Replace generic bullets with action verbs and measurable outcomes.",
                "Inject more frontend and platform engineering keywords for ATS targeting.",
              ]).map((item) => (
                <div key={item} className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Quick actions</p>
            <div className="mt-6 space-y-3">
              <Link href="/dashboard/upload" className="flex items-center justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-4 transition hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-white">
                <span className="flex items-center gap-3">
                  <FileText className="h-5 w-5" /> Upload resume
                </span>
                <span className="text-sm text-zinc-500">New</span>
              </Link>
              <Link href="/dashboard/interview" className="flex items-center justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-4 transition hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-white">
                <span className="flex items-center gap-3">
                  <MessageSquareText className="h-5 w-5" /> Mock interview
                </span>
                <span className="text-sm text-zinc-500">AI</span>
              </Link>
              <Link href="/dashboard/applications" className="flex items-center justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-4 transition hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-white">
                <span className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5" /> Track applications
                </span>
                <span className="text-sm text-zinc-500">Kanban</span>
              </Link>
              <Link href="/dashboard/ai-tools" className="flex items-center justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-4 transition hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-white">
                <span className="flex items-center gap-3">
                  <Wand2 className="h-5 w-5" /> AI tools
                </span>
                <span className="text-sm text-zinc-500">New</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <h2 className="text-xl font-semibold">Recent activity</h2>
            </div>
            <div className="mt-6 space-y-3">
              {activityFeed.map((item) => (
                <div key={`${item.title}-${item.timestamp}`} className="flex items-start justify-between rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{item.detail}</p>
                  </div>
                  <span className="text-sm text-zinc-500">{formatRelativeTime(item.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Roadmap</p>
            <div className="mt-6 space-y-4">
              {[
                "Resume upload and parsing",
                "Gemini-powered ATS and review engine",
                "Recruiter dashboard and interview flow",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
                    {index + 1}
                  </div>
                  <p className="font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
