"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getRiskLabel } from "@/lib/utils";
import type { ReviewIssue, Severity } from "@/lib/types";

interface RiskScoreProps {
  score: number;
  issues: ReviewIssue[];
}

const CIRCUMFERENCE = 2 * Math.PI * 40; // radius 40

export function RiskScore({ score, issues }: RiskScoreProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const { label, color, grade } = getRiskLabel(score);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const step = score / 40;
      const interval = setInterval(() => {
        current = Math.min(current + step, score);
        setDisplayScore(Math.round(current));
        if (current >= score) clearInterval(interval);
      }, 25);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  const offset = CIRCUMFERENCE - (displayScore / 100) * CIRCUMFERENCE;

  const severityCounts: Record<Severity, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };
  issues.forEach((i) => severityCounts[i.severity]++);

  const strokeColor =
    score >= 70
      ? "#f85149"
      : score >= 50
      ? "#e3b341"
      : score >= 30
      ? "#388bfd"
      : "#3fb950";

  return (
    <div className="glass rounded-xl p-6">
      <h3 className="text-sm font-medium text-[#8b949e] mb-4 uppercase tracking-wider">
        PR Risk Score
      </h3>

      <div className="flex items-center gap-6">
        {/* Ring */}
        <div className="relative flex-shrink-0">
          <svg width="100" height="100" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#21262d"
              strokeWidth="8"
            />
            {/* Score ring */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={strokeColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              transform="rotate(-90 50 50)"
              style={{ transition: "stroke-dashoffset 0.05s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className={`text-2xl font-bold tabular-nums ${color}`}
            >
              {displayScore}
            </span>
            <span className="text-[10px] text-[#8b949e]">/ 100</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className={`text-lg font-semibold ${color}`}>{label}</div>
          <div className="text-sm text-[#8b949e] mt-0.5">
            Grade:{" "}
            <span className={`font-bold ${color}`}>{grade}</span>
          </div>

          <div className="mt-3 space-y-1.5">
            {(["critical", "high", "medium", "low"] as Severity[]).map(
              (sev) =>
                severityCounts[sev] > 0 && (
                  <div key={sev} className="flex items-center gap-2 text-xs">
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        sev === "critical"
                          ? "bg-red-400"
                          : sev === "high"
                          ? "bg-yellow-400"
                          : sev === "medium"
                          ? "bg-blue-400"
                          : "bg-green-400"
                      }`}
                    />
                    <span className="text-[#8b949e] capitalize">{sev}</span>
                    <span className="font-medium text-[#e6edf3]">
                      {severityCounts[sev]}
                    </span>
                  </div>
                )
            )}
          </div>
        </div>
      </div>

      {/* Category bars */}
      <div className="mt-4 space-y-2">
        {(
          [
            { key: "security", label: "Security", color: "bg-red-500" },
            { key: "bug", label: "Bugs", color: "bg-orange-500" },
            { key: "performance", label: "Performance", color: "bg-blue-500" },
            { key: "quality", label: "Quality", color: "bg-purple-500" },
          ] as const
        ).map(({ key, label, color: barColor }) => {
          const count = issues.filter((i) => i.category === key).length;
          const pct = issues.length > 0 ? (count / issues.length) * 100 : 0;
          return (
            <div key={key}>
              <div className="flex justify-between text-xs text-[#8b949e] mb-1">
                <span>{label}</span>
                <span>{count}</span>
              </div>
              <div className="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${barColor}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
