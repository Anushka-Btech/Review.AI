"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Link, Code, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_PRS } from "@/lib/mock-data";

interface PRInputProps {
  onAnalyze: (diff: string) => void;
  loading: boolean;
}

type InputMode = "url" | "paste";

export function PRInput({ onAnalyze, loading }: PRInputProps) {
  const [mode, setMode] = useState<InputMode>("paste");
  const [prUrl, setPrUrl] = useState("");
  const [diffText, setDiffText] = useState("");
  const [fetchError, setFetchError] = useState("");

  const handleSubmit = async () => {
    if (mode === "paste") {
      if (!diffText.trim()) return;
      onAnalyze(diffText.trim());
    } else {
      if (!prUrl.trim()) return;
      setFetchError("");
      try {
        const res = await fetch(
          `/api/fetch-pr?url=${encodeURIComponent(prUrl)}`
        );
        const data = await res.json();
        if (!res.ok || data.error) {
          setFetchError(data.error || "Failed to fetch PR");
          return;
        }
        onAnalyze(data.diff);
      } catch {
        setFetchError("Network error — check your connection");
      }
    }
  };

  const loadDemo = (diff: string) => {
    setMode("paste");
    setDiffText(diff);
    onAnalyze(diff);
  };

  return (
    <div className="space-y-4">
      {/* Mode toggle */}
      <div className="glass rounded-xl p-1 flex gap-1 w-fit">
        {(["paste", "url"] as InputMode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              mode === m
                ? "bg-[#388bfd] text-white"
                : "text-[#8b949e] hover:text-[#e6edf3]"
            )}
          >
            {m === "url" ? <Link size={14} /> : <Code size={14} />}
            {m === "url" ? "GitHub PR URL" : "Paste Diff"}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="glass rounded-xl overflow-hidden">
        {mode === "paste" ? (
          <textarea
            value={diffText}
            onChange={(e) => setDiffText(e.target.value)}
            placeholder={`Paste your code diff here...\n\nExample:\n+ const user = db.query(\`SELECT * FROM users WHERE email = '\${email}'\`)\n- const user = db.query('SELECT * FROM users WHERE email = $1', [email])`}
            className="w-full bg-transparent text-sm font-mono text-[#c9d1d9] placeholder-[#484f58] p-4 resize-none outline-none"
            rows={12}
          />
        ) : (
          <div className="p-4">
            <input
              type="text"
              value={prUrl}
              onChange={(e) => setPrUrl(e.target.value)}
              placeholder="https://github.com/owner/repo/pull/123"
              className="w-full bg-transparent text-sm text-[#c9d1d9] placeholder-[#484f58] outline-none"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            {fetchError && (
              <p className="text-xs text-red-400 mt-2">{fetchError}</p>
            )}
          </div>
        )}

        {/* Footer bar */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[#30363d]">
          <p className="text-xs text-[#8b949e]">
            {mode === "paste"
              ? diffText
                ? `${diffText.split("\n").length} lines`
                : "Supports git diff format"
              : "Requires public repo or GITHUB_TOKEN"}
          </p>

          <button
            onClick={handleSubmit}
            disabled={
              loading ||
              (mode === "paste" ? !diffText.trim() : !prUrl.trim())
            }
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              loading || (mode === "paste" ? !diffText.trim() : !prUrl.trim())
                ? "bg-[#21262d] text-[#8b949e] cursor-not-allowed"
                : "bg-[#388bfd] hover:bg-[#58a6ff] text-white shadow-lg shadow-blue-500/20"
            )}
          >
            <Sparkles size={14} />
            {loading ? "Analyzing…" : "Analyze with AI"}
            {!loading && <ChevronRight size={14} />}
          </button>
        </div>
      </div>

      {/* Demo PRs */}
      <div>
        <p className="text-xs text-[#8b949e] mb-2">
          Try a demo PR:
        </p>
        <div className="flex flex-wrap gap-2">
          {DEMO_PRS.map((demo) => (
            <button
              key={demo.id}
              onClick={() => loadDemo(demo.diff)}
              disabled={loading}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border border-[#30363d] bg-[#161b22] text-[#8b949e] hover:border-[#388bfd] hover:text-[#e6edf3] transition-all disabled:opacity-50"
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  demo.badge === "critical" ? "bg-red-400" : "bg-yellow-400"
                )}
              />
              {demo.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
