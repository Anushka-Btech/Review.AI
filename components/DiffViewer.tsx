"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import type { ReviewIssue } from "@/lib/types";

interface DiffViewerProps {
  diff: string;
  issues: ReviewIssue[];
  selectedIssueId?: string;
}

export function DiffViewer({ diff, issues, selectedIssueId }: DiffViewerProps) {
  const issuesByLine = useMemo(() => {
    const map = new Map<number, ReviewIssue[]>();
    issues.forEach((issue) => {
      const existing = map.get(issue.line) || [];
      map.set(issue.line, [...existing, issue]);
    });
    return map;
  }, [issues]);

  const lines = useMemo(() => {
    const rawLines = diff.split("\n");
    let lineNum = 0;
    return rawLines.map((content, idx) => {
      const isAdd = content.startsWith("+") && !content.startsWith("+++");
      const isRemove = content.startsWith("-") && !content.startsWith("---");
      const isHeader =
        content.startsWith("@@") ||
        content.startsWith("diff") ||
        content.startsWith("index") ||
        content.startsWith("---") ||
        content.startsWith("+++");

      if (isAdd) lineNum++;
      else if (!isRemove && !isHeader) lineNum++;

      return {
        id: idx,
        content,
        lineNum: isAdd ? lineNum : isRemove ? null : lineNum,
        isAdd,
        isRemove,
        isHeader,
      };
    });
  }, [diff]);

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363d]">
        <h3 className="text-sm font-medium text-[#e6edf3]">Diff</h3>
        <div className="flex items-center gap-3 text-xs text-[#8b949e]">
          <span className="text-green-400">
            +{(diff.match(/^\+[^+]/gm) || []).length}
          </span>
          <span className="text-red-400">
            -{(diff.match(/^-[^-]/gm) || []).length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono border-collapse">
          <tbody>
            {lines.map((line) => {
              const lineIssues = line.lineNum
                ? issuesByLine.get(line.lineNum)
                : undefined;
              const hasIssue = !!lineIssues?.length;
              const isSelected = lineIssues?.some(
                (i) => i.id === selectedIssueId
              );

              return (
                <>
                  <tr
                    key={line.id}
                    className={cn(
                      "group",
                      line.isAdd &&
                        "bg-green-500/5 hover:bg-green-500/10",
                      line.isRemove &&
                        "bg-red-500/5 hover:bg-red-500/10",
                      line.isHeader && "bg-[#1c2128]",
                      hasIssue && "bg-red-500/10",
                      isSelected && "bg-red-500/20 ring-1 ring-inset ring-red-500/40"
                    )}
                  >
                    {/* Line number */}
                    <td className="select-none w-12 text-right pr-3 pl-2 text-[#8b949e] border-r border-[#21262d] py-0.5 align-top">
                      {line.lineNum || ""}
                    </td>

                    {/* Add/remove indicator */}
                    <td
                      className={cn(
                        "select-none w-4 text-center py-0.5 align-top",
                        line.isAdd && "text-green-400",
                        line.isRemove && "text-red-400"
                      )}
                    >
                      {line.isAdd ? "+" : line.isRemove ? "-" : " "}
                    </td>

                    {/* Content */}
                    <td
                      className={cn(
                        "py-0.5 pl-2 pr-4 align-top whitespace-pre",
                        line.isAdd && "text-[#aff5b4]",
                        line.isRemove && "text-[#ffa198]",
                        line.isHeader && "text-[#8b949e]",
                        !line.isAdd &&
                          !line.isRemove &&
                          !line.isHeader &&
                          "text-[#c9d1d9]"
                      )}
                    >
                      {line.content.slice(
                        line.isAdd || line.isRemove ? 1 : 0
                      )}
                    </td>

                    {/* Issue indicator */}
                    {hasIssue && (
                      <td className="pr-2 align-top py-0.5">
                        <div className="flex gap-1">
                          {lineIssues!.map((issue) => (
                            <span
                              key={issue.id}
                              className={cn(
                                "inline-block w-2 h-2 rounded-full mt-1",
                                issue.severity === "critical" && "bg-red-400",
                                issue.severity === "high" && "bg-yellow-400",
                                issue.severity === "medium" && "bg-blue-400",
                                issue.severity === "low" && "bg-green-400"
                              )}
                              title={`${issue.severity}: ${issue.title}`}
                            />
                          ))}
                        </div>
                      </td>
                    )}
                  </tr>

                  {/* Inline issue annotation */}
                  {hasIssue &&
                    lineIssues!.map((issue) => (
                      <tr
                        key={`annotation-${issue.id}`}
                        className={cn(
                          "border-y",
                          issue.severity === "critical"
                            ? "border-red-500/30 bg-red-500/5"
                            : issue.severity === "high"
                            ? "border-yellow-500/30 bg-yellow-500/5"
                            : issue.severity === "medium"
                            ? "border-blue-500/30 bg-blue-500/5"
                            : "border-green-500/30 bg-green-500/5"
                        )}
                      >
                        <td />
                        <td />
                        <td colSpan={2} className="px-3 py-2">
                          <div className="flex items-start gap-2">
                            <div
                              className={cn(
                                "flex-shrink-0 text-xs font-semibold uppercase px-1.5 py-0.5 rounded",
                                issue.severity === "critical"
                                  ? "bg-red-500/20 text-red-400"
                                  : issue.severity === "high"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : issue.severity === "medium"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-green-500/20 text-green-400"
                              )}
                            >
                              {issue.severity}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-[#e6edf3]">
                                {issue.title}
                              </p>
                              <p className="text-xs text-[#8b949e] mt-0.5">
                                {issue.suggestedFix}
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
