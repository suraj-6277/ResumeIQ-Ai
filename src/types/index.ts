export type UserRole = "admin" | "recruiter" | "candidate";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: "free" | "pro" | "team";
}

export interface ResumeInsight {
  score: number;
  atsScore: number;
  technicalScore: number;
  hrScore: number;
  communicationScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}
