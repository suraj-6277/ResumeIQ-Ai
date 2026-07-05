"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { createAccount, saveSession, signInWithEmailAndPassword } from "@/lib/auth";

export default function SignInPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"create" | "signin">("create");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (mode === "create") {
      if (!name.trim() || !email.trim() || password.length < 6) {
        setError("Please enter your name, a valid email, and a password with at least 6 characters.");
        return;
      }

      const result = createAccount({ name, email, password, role: "candidate" });
      if (!result.success) {
        setError(result.message);
        return;
      }

      saveSession(result.user);
      router.push("/dashboard");
      return;
    }

    if (!email.trim() || password.length < 6) {
      setError("Enter your email and password to sign in.");
      return;
    }

    const result = signInWithEmailAndPassword(email, password);
    if (!result.success) {
      setError(result.message);
      return;
    }

    saveSession(result.user);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.25),_transparent_40%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-6 py-16 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.25),_transparent_40%),linear-gradient(135deg,_#09090b,_#111827)]">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-[0_40px_200px_-60px_rgba(15,23,42,0.8)] backdrop-blur-2xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between bg-zinc-950 p-10 text-white dark:bg-zinc-900">
            <div>
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Sparkles className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-semibold">Welcome back to ResumeIQ AI.</h1>
              <p className="mt-4 max-w-md text-sm leading-7 text-zinc-300">
                Review resumes, track applications, and receive AI coaching that actually helps you move forward.
              </p>
            </div>
            <div className="mt-10 rounded-3xl border border-white/10 bg-white/10 p-6 text-sm text-zinc-300">
              <p className="font-medium text-white">Trusted by ambitious professionals</p>
              <p className="mt-2">“The best AI career coach I’ve used for interviews and targeted resume updates.”</p>
            </div>
          </div>
          <div className="p-8 sm:p-10">
            <div className="mb-8">
              <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900">
                <button type="button" onClick={() => { setMode("create"); setError(""); }} className={`rounded-full px-4 py-2 text-sm font-medium transition ${mode === "create" ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-300"}`}>
                  Create account
                </button>
                <button type="button" onClick={() => { setMode("signin"); setError(""); }} className={`rounded-full px-4 py-2 text-sm font-medium transition ${mode === "signin" ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-300"}`}>
                  Sign in
                </button>
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-zinc-950 dark:text-white">{mode === "create" ? "Create your career workspace" : "Welcome back"}</h2>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{mode === "create" ? "Create an account to save your resume work and AI insights." : "Use the email and password you created for your account."}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === "create" ? (
                <label className="block text-sm text-zinc-600 dark:text-zinc-300">
                  <span className="mb-2 block font-medium">Full name</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none ring-0 transition focus:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:border-white"
                    type="text"
                    placeholder="Ava Chen"
                    required
                  />
                </label>
              ) : null}
              <label className="block text-sm text-zinc-600 dark:text-zinc-300">
                <span className="mb-2 block font-medium">Email</span>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none ring-0 transition focus:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:border-white"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label className="block text-sm text-zinc-600 dark:text-zinc-300">
                <span className="mb-2 block font-medium">Password</span>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none ring-0 transition focus:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:border-white"
                  type="password"
                  placeholder="At least 6 characters"
                  minLength={6}
                  required
                />
              </label>
              {error ? <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">{error}</p> : null}
              <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-4 py-3 font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
                {mode === "create" ? "Create account" : "Sign in"} <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
              {mode === "create" ? "Already have an account?" : "Need an account?"}{" "}
              <button type="button" onClick={() => { setMode(mode === "create" ? "signin" : "create"); setError(""); }} className="font-medium text-zinc-950 dark:text-white">
                {mode === "create" ? "Sign in" : "Create account"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
