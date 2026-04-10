import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Simple file-based capture for MVP. Replace with GHL webhook or Substack API in production.
    const logPath = path.join(process.cwd(), "email-captures.jsonl");
    const entry = JSON.stringify({
      email,
      captured_at: new Date().toISOString(),
      source: "revenue-sentence",
    });

    await fs.appendFile(logPath, entry + "\n");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email capture error:", error);
    return NextResponse.json(
      { error: "Failed to save email. Please try again." },
      { status: 500 }
    );
  }
}
