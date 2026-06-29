// lib/analyze.ts
import OpenAI from "openai";
import { ReviewIssue, PRReview } from "./types";
import { computeRiskScore, computeSecurityRating, generateId } from "./utils";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const SYSTEM_PROMPT = `You are an elite senior software engineer performing a thorough code review. 
Your job is to analyze code diffs and find real, actionable issues — not hypothetical or nitpicky ones.

Return ONLY a raw JSON array (no markdown, no prose, no code fences) of issue objects.
If no issues are found, return an empty array: []

Each issue object must have exactly these fields:
{
  "id": "issue_001",
  "title": "Short specific title (max 8 words)",
  "severity": "critical" | "high" | "medium" | "low",
  "category": "security" | "bug" | "performance" | "quality",
  "file": "filename from the diff",
  "line": <line number as integer>,
  "explanation": "2-3 sentences. Technical and specific. What is wrong and how.",
  "whyItMatters": "Real-world impact. What can an attacker/user/system do because of this.",
  "suggestedFix": "One clear sentence describing the fix.",
  "codeSnippet": "The problematic code snippet (1-3 lines)",
  "fixedCode": "The corrected replacement code",
  "confidence": <integer 0-100>
}

Severity definitions:
- critical: security vulnerabilities (SQLi, XSS, auth bypass, secret exposure), data corruption
- high: crashes, unhandled exceptions, logic bugs that cause wrong behavior, data loss
- medium: performance bottlenecks (N+1, missing index), error handling gaps, resource leaks  
- low: code smells, naming issues, dead code, unnecessary complexity

Be specific about file names and line numbers from the diff.
Focus on the added lines (lines starting with +) — those are the new changes being reviewed.
Do not report issues in removed lines (starting with -).`;

export function buildUserPrompt(diff: string, language?: string): string {
  return `${language ? `Language: ${language}\n\n` : ""}Code diff to review:\n\n${diff}`;
}

export async function analyzeDiff(
  diff: string,
  language?: string,
  prUrl?: string
): Promise<PRReview> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          SYSTEM_PROMPT +
          '\n\nIMPORTANT: You must wrap your array in a JSON object: { "issues": [...] }',
      },
      {
        role: "user",
        content: buildUserPrompt(diff, language),
      },
    ],
    temperature: 0.2,
    max_tokens: 4000,
  });

  const raw = response.choices[0].message.content ?? "{}";
  let issues: ReviewIssue[] = [];

  try {
    const parsed = JSON.parse(raw);
    issues = (parsed.issues ?? parsed ?? []).map((issue: ReviewIssue, i: number) => ({
      ...issue,
      id: issue.id ?? `issue_${String(i + 1).padStart(3, "0")}`,
    }));
  } catch {
    issues = [];
  }

  const riskScore = computeRiskScore(issues);
  const securityRating = computeSecurityRating(riskScore);
  const filesAnalyzed = [...new Set(issues.map((i) => i.file))];

  const criticalCount = issues.filter((i) => i.severity === "critical").length;
  const highCount = issues.filter((i) => i.severity === "high").length;

  const summary =
    issues.length === 0
      ? "No significant issues found. This code looks clean."
      : `Found ${issues.length} issue${issues.length > 1 ? "s" : ""} including ${criticalCount} critical and ${highCount} high severity. ${
          criticalCount > 0
            ? "Immediate attention required before merging."
            : "Review suggested fixes before merging."
        }`;

  return {
    id: generateId(),
    prTitle: prUrl ? `PR Review` : "Code Review",
    prUrl,
    analyzedAt: new Date().toISOString(),
    issues,
    riskScore,
    securityRating,
    summary,
    filesAnalyzed,
  };
}
