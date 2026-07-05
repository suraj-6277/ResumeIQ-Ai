"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { getSession, getUserState, saveUserState } from "@/lib/auth";

export default function AIToolsPage() {
  const [company, setCompany] = useState("Vercel");
  const [role, setRole] = useState("Senior Frontend Engineer");
  const [resumeText, setResumeText] = useState("Software engineer with 6 years of experience building React, Next.js, TypeScript, and distributed systems. Led frontend architecture, improved performance, and collaborated across product and design.");
  const [jobDescription, setJobDescription] = useState("Senior Frontend Engineer focused on React, TypeScript, performance, design systems, and cross-functional leadership.");
  const [coverLetter, setCoverLetter] = useState("");
  const [match, setMatch] = useState<{ matchScore?: number; missingSkills?: string[]; summary?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const [coverResponse, matchResponse] = await Promise.all([
        fetch("/api/ai/cover-letter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ company, role, resumeText, jobDescription }),
        }),
        fetch("/api/ai/job-match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resumeText, jobDescription }),
        }),
      ]);

      const coverData = await coverResponse.json();
      const matchData = await matchResponse.json();
      setCoverLetter(coverData.content || "");
      setMatch(matchData);

      const activityEntry = {
        title: "AI toolkit used",
        detail: `Generated a cover letter and fit summary for ${role || "the selected role"}`,
        timestamp: Date.now(),
      };

      const currentUser = getSession();
      const existingActivities = getUserState<Array<{ title: string; detail: string; timestamp: number }>>("resumeiq-activity", currentUser) ?? [];
      const nextActivities = [activityEntry, ...existingActivities].slice(0, 5);
      saveUserState("resumeiq-activity", nextActivities, currentUser);

      saveUserState("resumeiq-analysis", {
        score: Math.max(78, Math.min(96, Number(matchData?.matchScore ?? 74) + 8)),
        atsScore: 90,
        suggestions: [
          "Strengthen the summary with more measurable outcomes",
          "Add explicit leadership and cross-functional impact",
          "Tailor the skills section to the target role",
        ],
      }, currentUser);
    } catch {
      setCoverLetter("Unable to generate a cover letter right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-6 py-10 text-zinc-950 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.16),_transparent_28%),linear-gradient(135deg,_#09090b,_#111827)] dark:text-white lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">AI toolkit</p>
            <h1 className="mt-2 text-3xl font-semibold">Generate cover letters and measure role fit</h1>
          </div>
          <div className="rounded-full bg-violet-500/10 p-3 text-violet-600 dark:text-violet-300">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-zinc-600 dark:text-zinc-300">
                <span className="mb-2 block font-medium">Company</span>
                <input value={company} onChange={(event) => setCompany(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-3 outline-none dark:border-zinc-800 dark:bg-zinc-900" placeholder="e.g. Stripe" />
              </label>
              <label className="block text-sm text-zinc-600 dark:text-zinc-300">
                <span className="mb-2 block font-medium">Target role</span>
                <input value={role} onChange={(event) => setRole(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-3 outline-none dark:border-zinc-800 dark:bg-zinc-900" placeholder="e.g. Product Engineer" />
              </label>
            </div>
            <label className="block text-sm text-zinc-600 dark:text-zinc-300">
              <span className="mb-2 block font-medium">Resume text</span>
              <textarea value={resumeText} onChange={(event) => setResumeText(event.target.value)} className="min-h-44 w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-4 outline-none dark:border-zinc-800 dark:bg-zinc-900" />
            </label>
            <label className="block text-sm text-zinc-600 dark:text-zinc-300">
              <span className="mb-2 block font-medium">Job description</span>
              <textarea value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} className="min-h-32 w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-4 outline-none dark:border-zinc-800 dark:bg-zinc-900" />
            </label>
            <button onClick={runAnalysis} disabled={loading} className="rounded-full bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
              {loading ? "Generating..." : "Generate insights"}
            </button>
          </div>

          <div className="space-y-4">
            <div className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Match summary</p>
              <div className="mt-4 text-4xl font-semibold">{match?.matchScore ?? 74}%</div>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{match?.summary ?? "Your background is directionally aligned and should be framed around leadership, platform execution, and measurable product impact."}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(match?.missingSkills ?? ["Leadership", "System Design", "Metrics storytelling"]).map((skill) => (
                  <span key={skill} className="rounded-full border border-zinc-300 px-3 py-1 text-sm dark:border-zinc-700">{skill}</span>
                ))}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Cover letter draft</p>
              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-zinc-600 dark:text-zinc-400">{coverLetter || "Your generated cover letter will appear here."}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
