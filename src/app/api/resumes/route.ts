import { NextResponse } from "next/server";
import { analyzeResumeText } from "@/lib/ai/resume-review";
import { parseResumeFile } from "@/lib/resume/parser";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const parsed = await parseResumeFile(file);
    const analysis = await analyzeResumeText(parsed.text);

    return NextResponse.json({
      ok: true,
      fileName: parsed.fileName,
      filePath: parsed.filePath,
      text: parsed.text,
      analysis,
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to process resume" }, { status: 500 });
  }
}
