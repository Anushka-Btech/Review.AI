export type Severity = "critical" | "high" | "medium" | "low";
export type Category = "security" | "bug" | "performance" | "quality";

export interface ReviewIssue {
  id: string;
  title: string;
  severity: Severity;
  category: Category;
  file: string;
  line: number;
  explanation: string;
  whyItMatters: string;
  suggestedFix: string;
  fixedCode: string;
  confidence: number;
}

export interface PRReview {
  id: string;
  prTitle: string;
  prUrl?: string;
  author?: string;
  filesChanged: number;
  additions: number;
  deletions: number;
  riskScore: number;
  issues: ReviewIssue[];
  analyzedAt: Date;
  rawDiff: string;
}

export interface AnalyzeRequest {
  diff: string;
  language?: string;
  prUrl?: string;
}

export interface AnalyzeResponse {
  issues: ReviewIssue[];
  riskScore: number;
  summary: string;
}

export const SEVERITY_CONFIG: Record<
  Severity,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  critical: {
    label: "Critical",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    dot: "bg-red-400",
  },
  high: {
    label: "High",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    dot: "bg-yellow-400",
  },
  medium: {
    label: "Medium",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    dot: "bg-blue-400",
  },
  low: {
    label: "Low",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
    dot: "bg-green-400",
  },
};

export const CATEGORY_CONFIG: Record<
  Category,
  { label: string; icon: string; color: string }
> = {
  security: { label: "Security", icon: "shield", color: "text-red-400" },
  bug: { label: "Bug", icon: "bug", color: "text-orange-400" },
  performance: { label: "Performance", icon: "zap", color: "text-blue-400" },
  quality: { label: "Quality", icon: "code", color: "text-purple-400" },
};
