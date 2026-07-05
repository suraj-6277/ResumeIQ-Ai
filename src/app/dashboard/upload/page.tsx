"use client";

import { useState } from "react";
import { FileUp, Sparkles } from "lucide-react";

export default function UploadResumePage() {
  const [fileName, setFileName] = useState("No file selected");
  const [status, setStatus] = useState("Choose a file to begin the analysis.");
  const [analysis, setAnalysis] = useState<{ score: number; atsScore: number; suggestions: string[] } | null>(null);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setStatus("Processing resume...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/resumes", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.analysis) {
        setAnalysis(data.analysis);
        window.localStorage.setItem("resumeiq-analysis", JSON.stringify(data.analysis));
        setStatus("Resume analysis complete. Your dashboard has been updated.");
      } else {
        setStatus(data.error || "Unable to process the file.");
      }
    } catch {
      setStatus("Unable to process the file right now.");
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-6 py-10 text-zinc-950 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.16),_transparent_28%),linear-gradient(135deg,_#09090b,_#111827)] dark:text-white lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Resume workflow</p>
            <h1 className="mt-2 text-3xl font-semibold">Upload and parse your resume</h1>
          </div>
          <div className="rounded-full bg-violet-500/10 p-3 text-violet-600 dark:text-violet-300">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <label className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-[2rem] border border-dashed border-zinc-300 bg-zinc-50/80 p-10 text-center transition hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900/70 dark:hover:border-white">
            <div className="rounded-full bg-zinc-950 p-4 text-white dark:bg-white dark:text-zinc-950">
              <FileUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-semibold">Drop your resume here</p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">PDF, DOCX, and TXT supported</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.docx,.txt"
              onChange={handleUpload}
            />
          </label>

          <div className="rounded-[2rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
            <h2 className="text-xl font-semibold">What happens next</h2>
            <div className="mt-6 space-y-4 text-sm text-zinc-600 dark:text-zinc-300">
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                <p className="font-medium text-zinc-950 dark:text-white">1. File validation</p>
                <p className="mt-1">We verify the document type and size before processing.</p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                <p className="font-medium text-zinc-950 dark:text-white">2. AI parsing</p>
                <p className="mt-1">Text is extracted and structured into resume sections.</p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                <p className="font-medium text-zinc-950 dark:text-white">3. Review & optimize</p>
                <p className="mt-1">We score the resume and recommend targeted improvements.</p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:border-emerald-900 dark:text-emerald-300">
              <p className="font-medium">Selected file</p>
              <p className="mt-1">{fileName}</p>
              <p className="mt-2">{status}</p>
            </div>
            {analysis && (
              <div className="mt-4 rounded-2xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                <p className="font-medium text-zinc-950 dark:text-white">AI score</p>
                <p className="mt-2 text-2xl font-semibold">{analysis.score}/100</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">ATS {analysis.atsScore}/100</p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {analysis.suggestions.slice(0, 3).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
