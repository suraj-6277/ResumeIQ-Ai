"use client";

import { useMemo, useState } from "react";
import { Sparkles, BrainCircuit, ChevronRight } from "lucide-react";

const initialQuestions = {
  technical: [
    "Walk me through a complex React state management decision you made.",
    "How would you optimize a slow dashboard experience for large datasets?",
  ],
  hr: [
    "Tell me about a time you influenced a cross-functional team.",
    "How do you turn ambiguous feedback into a clear execution plan?",
  ],
  behavioral: [
    "Describe a high-pressure moment where you had to ship quickly.",
    "Tell me about a time you failed and what you learned.",
  ],
};

export default function InterviewPage() {
  const [role, setRole] = useState("Senior Product Engineer");
  const [company, setCompany] = useState("Vercel");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questions, setQuestions] = useState(initialQuestions);

  const handleGenerate = () => {
    setQuestions({
      technical: [
        `How would you architect a performant ${role.toLowerCase()} system for a fast-growing product team?`,
        `Describe how you would explain a technical decision to a non-technical stakeholder at ${company}.`,
      ],
      hr: [
        `Why are you a strong fit for this ${role} role at ${company}?`,
        `Tell me about a time you had to align stakeholders with competing priorities.`,
      ],
      behavioral: [
        `Describe a moment when you had to work through ambiguity under ${difficulty.toLowerCase()} pressure.`,
        `Tell me about a time you had to improve a flawed process quickly.`,
      ],
    });
  };

  const sections = useMemo(
    () => [
      { title: "Technical", items: questions.technical },
      { title: "HR", items: questions.hr },
      { title: "Behavioral", items: questions.behavioral },
    ],
    [questions],
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-6 py-10 text-zinc-950 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.16),_transparent_28%),linear-gradient(135deg,_#09090b,_#111827)] dark:text-white lg:px-10">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Mock interview</p>
            <h1 className="mt-2 text-3xl font-semibold">Practice with a recruiter-ready interview flow</h1>
          </div>
          <div className="rounded-full bg-violet-500/10 p-3 text-violet-600 dark:text-violet-300">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
            <label className="mb-4 block text-sm text-zinc-600 dark:text-zinc-300">
              <span className="mb-2 block font-medium">Role</span>
              <input value={role} onChange={(event) => setRole(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-800 dark:bg-zinc-950" />
            </label>
            <label className="mb-4 block text-sm text-zinc-600 dark:text-zinc-300">
              <span className="mb-2 block font-medium">Company</span>
              <input value={company} onChange={(event) => setCompany(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-800 dark:bg-zinc-950" />
            </label>
            <label className="mb-4 block text-sm text-zinc-600 dark:text-zinc-300">
              <span className="mb-2 block font-medium">Difficulty</span>
              <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-800 dark:bg-zinc-950">
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </label>
            <button onClick={handleGenerate} className="flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
              <BrainCircuit className="h-4 w-4" /> Generate questions
            </button>
          </div>

          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.title} className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
                <h2 className="text-lg font-semibold">{section.title} questions</h2>
                <div className="mt-4 space-y-3">
                  {section.items.map((item) => (
                    <div key={item} className="flex items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
                      <p>{item}</p>
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
