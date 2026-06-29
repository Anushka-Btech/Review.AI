"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { SeverityBadge, CategoryBadge } from "./ui/badge";
import { cn } from "@/lib/utils";
import type { ReviewIssue } from "@/lib/types";

interface IssueCardProps {
  issue: ReviewIssue;
  index: number;
  defaultOpen?: boolean;
}

export function IssueCard({ issue, index, defaultOpen = false }: IssueCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);

  const leftBorderColor =
    issue.severity === "critical"
      ? "border-l-red-500"
      : issue.severity === "high"
      ? "border-l-yellow-500"
      : issue.severity === "medium"
      ? "border-l-blue-500"
      : "border-l-green-500";

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(issue.fixedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
      className={cn(
        "border-l-2 bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden",
        leftBorderColor
      )}
    >
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2 flex-shrink-0">
          <SeverityBadge severity={issue.severity} />
          <CategoryBadge category={issue.category} />
        </div>

        <span className="font-medium text-sm text-[#e6edf3] flex-1 min-w-0 truncate">
          {issue.title}
        </span>

        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-xs text-[#8b949e] font-mono">
            {issue.file}:{issue.line}
          </span>
          <span className="text-xs text-[#8b949e]">
            {issue.confidence}% conf.
          </span>
          {open ? (
            <ChevronUp size={14} className="text-[#8b949e]" />
          ) : (
            <ChevronDown size={14} className="text-[#8b949e]" />
          )}
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 border-t border-[#21262d] pt-3">
              {/* Explanation */}
              <div>
                <p className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider mb-1">
                  Problem
                </p>
                <p className="text-sm text-[#c9d1d9]">{issue.explanation}</p>
              </div>

              {/* Why it matters */}
              <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3">
                <p className="text-xs font-semibold text-yellow-400 mb-1">
                  ⚠ Why it matters
                </p>
                <p className="text-sm text-[#c9d1d9]">{issue.whyItMatters}</p>
              </div>

              {/* Suggested fix */}
              <div>
                <p className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider mb-1">
                  How to fix
                </p>
                <p className="text-sm text-[#c9d1d9]">{issue.suggestedFix}</p>
              </div>

              {/* Fixed code */}
              {issue.fixedCode && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-semibold text-green-400 uppercase tracking-wider">
                      Fixed code
                    </p>
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1 text-xs text-[#8b949e] hover:text-[#e6edf3] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check size={12} className="text-green-400" />
                          <span className="text-green-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="bg-[#0d1117] border border-[#30363d] rounded-lg p-3 text-xs font-mono text-green-300 overflow-x-auto whitespace-pre-wrap">
                    {issue.fixedCode}
                  </pre>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
