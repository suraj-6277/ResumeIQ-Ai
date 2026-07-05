import { NextResponse } from "next/server";
import { generateCoverLetter } from "@/lib/ai/resume-review";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { company, role, resumeText, jobDescription } = body as {
      company: string;
      role: string;
      resumeText: string;
      jobDescription?: string;
    };
    const result = await generateCoverLetter({ company, role, resumeText, jobDescription });
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ error: "Unable to generate cover letter" }, { status: 500 });
  }
}
