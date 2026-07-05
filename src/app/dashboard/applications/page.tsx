"use client";

import { useState } from "react";
import { Briefcase, Plus, Sparkles } from "lucide-react";

const initialColumns = {
  wishlist: [
    { company: "Linear", role: "Design Engineer", stage: "Wishlist" },
    { company: "Vercel", role: "Frontend Engineer", stage: "Wishlist" },
  ],
  applied: [
    { company: "Stripe", role: "Platform Engineer", stage: "Applied" },
  ],
  interview: [
    { company: "Notion", role: "Senior Product Engineer", stage: "Interview" },
  ],
  offer: [],
  rejected: [],
};

type StageKey = keyof typeof initialColumns;

export default function ApplicationsPage() {
  const [columns, setColumns] = useState(initialColumns);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [stage, setStage] = useState<StageKey>("wishlist");

  const handleAdd = () => {
    if (!company || !role) return;
    setColumns((current) => ({
      ...current,
      [stage]: [{ company, role, stage: stage === "wishlist" ? "Wishlist" : stage === "applied" ? "Applied" : stage === "interview" ? "Interview" : stage === "offer" ? "Offer" : "Rejected" }, ...current[stage]],
    }));
    setCompany("");
    setRole("");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-6 py-10 text-zinc-950 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.16),_transparent_28%),linear-gradient(135deg,_#09090b,_#111827)] dark:text-white lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">Job tracker</p>
            <h1 className="mt-2 text-3xl font-semibold">Stay on top of the hiring pipeline</h1>
          </div>
          <div className="rounded-full bg-violet-500/10 p-3 text-violet-600 dark:text-violet-300">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
            <h2 className="text-lg font-semibold">Add an application</h2>
            <div className="mt-4 space-y-3">
              <input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Company" className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-800 dark:bg-zinc-950" />
              <input value={role} onChange={(event) => setRole(event.target.value)} placeholder="Role" className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-800 dark:bg-zinc-950" />
              <select value={stage} onChange={(event) => setStage(event.target.value as StageKey)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none dark:border-zinc-800 dark:bg-zinc-950">
                <option value="wishlist">Wishlist</option>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
              <button onClick={handleAdd} className="flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
                <Plus className="h-4 w-4" /> Add application
              </button>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            {Object.entries(columns).map(([key, items]) => (
              <div key={key} className="rounded-[1.5rem] border border-zinc-200/70 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                <div className="mb-4 flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  <h3 className="font-semibold capitalize">{key}</h3>
                </div>
                <div className="space-y-3">
                  {items.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-zinc-300 p-4 text-sm text-zinc-500 dark:border-zinc-700">No applications in this stage.</div>
                  ) : (
                    items.map((item) => (
                      <div key={`${item.company}-${item.role}`} className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
                        <p className="font-semibold text-zinc-950 dark:text-white">{item.company}</p>
                        <p className="mt-1">{item.role}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">{item.stage}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
