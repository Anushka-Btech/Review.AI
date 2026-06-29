import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/prompts";
import { calculateRiskScore } from "@/lib/utils";
import type { ReviewIssue } from "@/lib/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { diff, language, prUrl } = await req.json();

    if (!diff || typeof diff !== "string") {
      return NextResponse.json({ error: "diff is required" }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY not configured" },
        { status: 500 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 0.1,
      max_tokens: 4000,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(diff, language) },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    let parsed: { issues: ReviewIssue[]; summary: string };
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { error: "AI returned invalid JSON" },
        { status: 500 }
      );
    }

    const issues: ReviewIssue[] = (parsed.issues || []).map(
      (issue: ReviewIssue, idx: number) => ({
        ...issue,
        id: issue.id || `issue_${String(idx + 1).padStart(3, "0")}`,
        confidence: Math.min(100, Math.max(0, issue.confidence || 80)),
      })
    );

    const riskScore = calculateRiskScore(issues);

    return NextResponse.json({
      issues,
      riskScore,
      summary: parsed.summary || "Analysis complete.",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("Analyze error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
