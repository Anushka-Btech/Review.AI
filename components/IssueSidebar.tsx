"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { IssueCard } from "./IssueCard";
import { cn } from "@/lib/utils";
import type { ReviewIssue, Severity, Category } from "@/lib/types";

interface IssueSidebarProps {
  issues: ReviewIssue[];
  summary?: string;
}

const SEVERITY_ORDER: Severity[] = ["critical", "high", "medium", "low"];

export function IssueSidebar({ issues, summary }: IssueSidebarProps) {
  const [activeSeverity, setActiveSeverity] = useState<Severity | "all">("all");
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  const filtered = issues.filter((i) => {
    const sevMatch = activeSeverity === "all" || i.severity === activeSeverity;
    const catMatch = activeCategory === "all" || i.category === activeCategory;
    return sevMatch && catMatch;
  });

  const severityCounts = SEVERITY_ORDER.reduce((acc, sev) => {
    acc[sev] = issues.filter((i) => i.severity === sev).length;
    return acc;
  }, {} as Record<Severity, number>);

  return (
    <div className="space-y-4">
      {/* Summary */}
      {summary && (
        <div className="glass rounded-xl p-4">
          <p className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider mb-1">
            AI Summary
          </p>
          <p className="text-sm text-[#c9d1d9]">{summary}</p>
        </div>
      )}

      {/* Filters */}
      <div className="glass rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8b949e] uppercase tracking-wider">
          <Filter size={12} />
          Filters
        </div>

        {/* Severity filter */}
        <div>
          <p className="text-xs text-[#8b949e] mb-1.5">Severity</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setActiveSeverity("all")}
              className={cn(
                "px-2.5 py-1 rounded text-xs transition-colors",
                activeSeverity === "all"
                  ? "bg-[#388bfd] text-white"
                  : "bg-[#21262d] text-[#8b949e] hover:text-[#e6edf3]"
              )}
            >
              All ({issues.length})
            </button>
            {SEVERITY_ORDER.map((sev) =>
              severityCounts[sev] > 0 ? (
                <button
                  key={sev}
                  onClick={() => setActiveSeverity(sev)}
                  className={cn(
                    "px-2.5 py-1 rounded text-xs capitalize transition-colors",
                    activeSeverity === sev
                      ? sev === "critical"
                        ? "bg-red-500/30 text-red-300"
                        : sev === "high"
                        ? "bg-yellow-500/30 text-yellow-300"
                        : sev === "medium"
                        ? "bg-blue-500/30 text-blue-300"
                        : "bg-green-500/30 text-green-300"
                      : "bg-[#21262d] text-[#8b949e] hover:text-[#e6edf3]"
                  )}
                >
                  {sev} ({severityCounts[sev]})
                </button>
              ) : null
            )}
          </div>
        </div>

        {/* Category filter */}
        <div>
          <p className="text-xs text-[#8b949e] mb-1.5">Category</p>
          <div className="flex flex-wrap gap-1.5">
            {(["all", "security", "bug", "performance", "quality"] as const).map(
              (cat) => {
                const count =
                  cat === "all"
                    ? issues.length
                    : issues.filter((i) => i.category === cat).length;
                if (cat !== "all" && count === 0) return null;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "px-2.5 py-1 rounded text-xs capitalize transition-colors",
                      activeCategory === cat
                        ? "bg-[#388bfd] text-white"
                        : "bg-[#21262d] text-[#8b949e] hover:text-[#e6edf3]"
                    )}
                  >
                    {cat} ({count})
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>

      {/* Issues list */}
      <div className="space-y-2">
        <p className="text-xs text-[#8b949e]">
          Showing {filtered.length} of {issues.length} issues
        </p>

        {filtered.length === 0 ? (
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-sm text-[#8b949e]">No issues match the filter</p>
          </div>
        ) : (
          filtered.map((issue, i) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              index={i}
              defaultOpen={i === 0 && issue.severity === "critical"}
            />
          ))
        )}
      </div>
    </div>
  );
}
