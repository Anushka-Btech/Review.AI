"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { PRInput } from "@/components/PRInput";
import { AnalyzingState } from "@/components/AnalyzingState";
import { DiffViewer } from "@/components/DiffViewer";
import { IssueSidebar } from "@/components/IssueSidebar";
import { RiskScore } from "@/components/RiskScore";
import { calculateRiskScore, countDiffStats } from "@/lib/utils";
import { MOCK_ISSUES_AUTH } from "@/lib/mock-data";
import { DEMO_PRS } from "@/lib/mock-data";
import type { ReviewIssue } from "@/lib/types";
import { AlertCircle, RotateCcw, FileCode } from "lucide-react";

type State = "idle" | "loading" | "done" | "error";

export default function ReviewPage() {
  const [appState, setAppState] = useState<State>("idle");
  const [diff, setDiff] = useState("");
  const [issues, setIssues] = useState<ReviewIssue[]>([]);
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");

  const handleAnalyze = useCallback(
    async (inputDiff: string) => {
      // Demo shortcut: if it's the first demo PR, use mock data for instant demo
      const demoMatch = DEMO_PRS.find((d) => d.diff === inputDiff);
      if (demoMatch && demoMatch.issues.length > 0) {
        setDiff(inputDiff);
        setAppState("loading");
        // Simulate AI delay for demo effect
        await new Promise((r) => setTimeout(r, 3000));
        setIssues(demoMatch.issues);
        setSummary(
          "This PR has multiple critical security vulnerabilities. The SQL injection issues alone could compromise the entire database. Immediate remediation required before merge."
        );
        setAppState("done");
        return;
      }

      setDiff(inputDiff);
      setAppState("loading");
      setError("");

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ diff: inputDiff }),
        });

        const data = await res.json();

        if (!res.ok || data.error) {
          throw new Error(data.error || "Analysis failed");
        }

        setIssues(data.issues);
        setSummary(data.summary);
        setAppState("done");
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setError(msg);
        setAppState("error");
      }
    },
    []
  );

  const handleReset = () => {
    setAppState("idle");
    setDiff("");
    setIssues([]);
    setSummary("");
    setError("");
  };

  const stats = diff ? countDiffStats(diff) : null;
  const riskScore = calculateRiskScore(issues);

  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-bold text-[#e6edf3] flex items-center gap-2">
              <FileCode size={20} className="text-[#388bfd]" />
              Code Review
            </h1>
            <p className="text-sm text-[#8b949e] mt-0.5">
              AI-powered analysis for bugs, security, and performance
            </p>
          </div>

          {appState === "done" && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-[#8b949e] hover:text-[#e6edf3] border border-[#30363d] hover:border-[#8b949e] transition-colors"
            >
              <RotateCcw size={14} />
              New review
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {/* IDLE — input */}
          {appState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              <PRInput onAnalyze={handleAnalyze} loading={false} />
            </motion.div>
          )}

          {/* LOADING */}
          {appState === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-lg mx-auto"
            >
              <AnalyzingState linesCount={diff.split("\n").length} />
            </motion.div>
          )}

          {/* ERROR */}
          {appState === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-lg mx-auto"
            >
              <div className="glass rounded-xl p-6 text-center border border-red-500/30">
                <AlertCircle size={32} className="text-red-400 mx-auto mb-3" />
                <h3 className="font-semibold text-[#e6edf3] mb-2">Analysis failed</h3>
                <p className="text-sm text-[#8b949e] mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg bg-[#21262d] text-[#e6edf3] text-sm hover:bg-[#30363d] transition-colors"
                >
                  Try again
                </button>
              </div>
            </motion.div>
          )}

          {/* DONE — results */}
          {appState === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* Stats bar */}
              <div className="glass rounded-xl p-4 mb-6 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-[#8b949e]">Files:</span>
                  <span className="font-medium text-[#e6edf3]">
                    {stats?.files ?? 1}
                  </span>
                </div>
                <div className="w-px h-4 bg-[#30363d]" />
                <div className="flex items-center gap-2">
                  <span className="text-green-400">
                    +{stats?.additions ?? 0}
                  </span>
                  <span className="text-red-400">
                    -{stats?.deletions ?? 0}
                  </span>
                </div>
                <div className="w-px h-4 bg-[#30363d]" />
                <div className="flex items-center gap-2">
                  <span className="text-[#8b949e]">Issues:</span>
                  <span className="font-medium text-[#e6edf3]">
                    {issues.length}
                  </span>
                </div>
                <div className="ml-auto">
                  {issues.length === 0 ? (
                    <span className="flex items-center gap-1.5 text-green-400 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      No issues found
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-red-400 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                      Needs attention
                    </span>
                  )}
                </div>
              </div>

              {/* Main layout */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
                {/* Left: diff + risk */}
                <div className="space-y-6 min-w-0">
                  <RiskScore score={riskScore} issues={issues} />
                  <DiffViewer diff={diff} issues={issues} />
                </div>

                {/* Right: issues */}
                <div className="lg:sticky lg:top-20 lg:self-start">
                  <IssueSidebar issues={issues} summary={summary} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
