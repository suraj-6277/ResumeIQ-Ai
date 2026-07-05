"use client";

import type { UserProfile } from "@/types";

const SESSION_KEY = "resumeiq-session";
const ACCOUNTS_KEY = "resumeiq-accounts";

export function getUserStorageKey(key: string, user?: UserProfile | null) {
  const activeUser = user ?? getSession();
  const userId = activeUser?.id ?? "guest";
  return `resumeiq:${userId}:${key}`;
}

export function saveUserState<T>(key: string, value: T, user?: UserProfile | null) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(getUserStorageKey(key, user), JSON.stringify(value));
}

export function getUserState<T>(key: string, user?: UserProfile | null): T | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(getUserStorageKey(key, user));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

type StoredUser = UserProfile & { password: string };

export function saveSession(user: UserProfile) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}

function getAccounts(): StoredUser[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(ACCOUNTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredUser[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function createAccount({
  name,
  email,
  password,
  role = "candidate",
}: {
  name: string;
  email: string;
  password: string;
  role?: UserProfile["role"];
}) {
  const accounts = getAccounts();
  const normalizedEmail = email.trim().toLowerCase();
  const existing = accounts.find((account) => account.email.toLowerCase() === normalizedEmail);

  if (existing) {
    return { success: false as const, message: "An account with that email already exists." };
  }

  const user: StoredUser = {
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    role,
    plan: role === "recruiter" ? "team" : "pro",
    password,
  };

  saveAccounts([...accounts, user]);
  return { success: true as const, user: { ...user, password: undefined } as UserProfile };
}

export function signInWithEmailAndPassword(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const account = getAccounts().find((entry) => entry.email.toLowerCase() === normalizedEmail && entry.password === password);

  if (!account) {
    return { success: false as const, message: "We could not find an account with those details." };
  }

  return { success: true as const, user: { ...account, password: undefined } as UserProfile };
}
