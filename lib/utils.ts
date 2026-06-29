import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ReviewIssue, Severity } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateRiskScore(issues: ReviewIssue[]): number {
  if (issues.length === 0) return 0;
  const weights: Record<Severity, number> = {
    critical: 30,
    high: 15,
    medium: 7,
    low: 2,
  };
  const raw = issues.reduce((sum, i) => sum + weights[i.severity], 0);
  return Math.min(100, raw);
}

export function getRiskLabel(score: number): {
  label: string;
  color: string;
  grade: string;
} {
  if (score >= 70)
    return { label: "Critical Risk", color: "text-red-400", grade: "F" };
  if (score >= 50)
    return { label: "High Risk", color: "text-orange-400", grade: "D" };
  if (score >= 30)
    return { label: "Medium Risk", color: "text-yellow-400", grade: "C" };
  if (score >= 15)
    return { label: "Low Risk", color: "text-blue-400", grade: "B" };
  return { label: "Clean", color: "text-green-400", grade: "A" };
}

export function parseDiffLines(
  diff: string
): { line: number; content: string; type: "add" | "remove" | "context" }[] {
  const lines = diff.split("\n");
  let lineNum = 0;
  return lines.map((content) => {
    if (content.startsWith("+") && !content.startsWith("+++")) {
      lineNum++;
      return { line: lineNum, content, type: "add" as const };
    } else if (content.startsWith("-") && !content.startsWith("---")) {
      return { line: lineNum, content, type: "remove" as const };
    } else {
      if (!content.startsWith("@@") && !content.startsWith("diff")) lineNum++;
      return { line: lineNum, content, type: "context" as const };
    }
  });
}

export function countDiffStats(diff: string): {
  additions: number;
  deletions: number;
  files: number;
} {
  const additions = (diff.match(/^\+[^+]/gm) || []).length;
  const deletions = (diff.match(/^-[^-]/gm) || []).length;
  const files = (diff.match(/^diff --git/gm) || []).length || 1;
  return { additions, deletions, files };
}
