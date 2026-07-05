import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import mammoth from "mammoth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export interface ParsedResumeResult {
  text: string;
  fileName: string;
  filePath: string;
}

export async function parseResumeFile(file: File): Promise<ParsedResumeResult> {
  const fileName = file.name.replace(/\s+/g, "-");
  const extension = path.extname(fileName).toLowerCase();
  const bytes = Buffer.from(await file.arrayBuffer());

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const id = randomUUID();
  const storedPath = path.join(UPLOAD_DIR, `${id}${extension}`);
  await fs.writeFile(storedPath, bytes);

  let text = "";

  if (extension === ".pdf") {
    const pdfParseModule = await import("pdf-parse");
    const parsed = await (pdfParseModule as typeof import("pdf-parse") & { default?: (data: Buffer) => Promise<{ text?: string }> }).default?.(bytes) ?? (await (pdfParseModule as unknown as { default?: (data: Buffer) => Promise<{ text?: string }> }).default?.(bytes));
    text = parsed?.text || "";
  } else if (extension === ".docx") {
    const result = await mammoth.extractRawText({ buffer: bytes });
    text = result.value || "";
  } else if (extension === ".txt") {
    text = bytes.toString("utf8");
  } else {
    throw new Error("Unsupported file type");
  }

  return {
    text,
    fileName,
    filePath: `/uploads/${path.basename(storedPath)}`,
  };
}
