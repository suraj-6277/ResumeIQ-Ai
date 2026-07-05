import { NextResponse } from "next/server";
import { generateJobMatch } from "@/lib/ai/resume-review";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { resumeText, jobDescription } = body as { resumeText: string; jobDescription: string };
    const result = await generateJobMatch({ resumeText, jobDescription });
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ error: "Unable to generate job match" }, { status: 500 });
  }
}
