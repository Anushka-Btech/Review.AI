import Link from "next/link";
import { Header } from "@/components/Header";
import { ArrowRight, Shield, Zap, Bug, Code2, CheckCircle } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "Security Analysis",
    desc: "Detect SQL injection, XSS, hardcoded secrets, auth bypasses, and OWASP Top 10 vulnerabilities.",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: Bug,
    title: "Bug Detection",
    desc: "Catch unhandled exceptions, logic errors, race conditions, and null pointer risks before they ship.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    icon: Zap,
    title: "Performance Issues",
    desc: "Identify N+1 queries, memory leaks, inefficient algorithms, and unnecessary re-renders.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Code2,
    title: "Code Quality",
    desc: "Surface code smells, missing error handling, poor naming, and maintainability concerns.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

const STEPS = [
  { num: "01", title: "Paste your diff", desc: "Drop in a GitHub PR URL or paste your git diff directly." },
  { num: "02", title: "AI analyzes", desc: "GPT-4o scans for bugs, security holes, and performance issues." },
  { num: "03", title: "Get actionable fixes", desc: "Every issue comes with a severity rating, explanation, and copy-paste fix." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-blue-500/10 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Powered by GPT-4o
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold text-[#e6edf3] leading-tight mb-6">
            AI Code Review
            <br />
            <span className="gradient-text">before it hits prod</span>
          </h1>

          <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-8">
            ReviewAI analyzes your pull requests in seconds — detecting security
            vulnerabilities, bugs, and performance issues with actionable fixes.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link
              href="/review"
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold bg-[#388bfd] hover:bg-[#58a6ff] text-white transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              Start reviewing free
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-12 text-sm">
            {[
              ["10s", "average analysis time"],
              ["9+", "issue types detected"],
              ["4o", "GPT model"],
            ].map(([val, label]) => (
              <div key={val} className="text-center">
                <div className="text-2xl font-bold gradient-text">{val}</div>
                <div className="text-[#8b949e] text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-[#e6edf3] text-center mb-3">
          Everything your reviewer misses
        </h2>
        <p className="text-[#8b949e] text-center mb-10">
          ReviewAI catches what tired eyes skip over at 11pm on a Friday.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="glass rounded-xl p-5 hover:border-[#388bfd]/30 transition-colors group"
            >
              <div
                className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center mb-4`}
              >
                <f.icon size={20} className={f.color} />
              </div>
              <h3 className="font-semibold text-[#e6edf3] mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-[#e6edf3] text-center mb-10">
          Three steps to a cleaner codebase
        </h2>

        <div className="space-y-4">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="glass rounded-xl p-5 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#388bfd]/10 border border-[#388bfd]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#388bfd] text-sm font-bold">{step.num}</span>
              </div>
              <div>
                <h3 className="font-semibold text-[#e6edf3] mb-1">{step.title}</h3>
                <p className="text-sm text-[#8b949e]">{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="ml-auto text-[#30363d]">
                  <ArrowRight size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="gradient-border rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#e6edf3] mb-3">
            Lint catches syntax.
            <br />
            <span className="gradient-text">ReviewAI catches disasters.</span>
          </h2>
          <p className="text-[#8b949e] mb-6">
            Try it free — no signup required.
          </p>
          <Link
            href="/review"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-[#388bfd] hover:bg-[#58a6ff] text-white transition-all"
          >
            Review a PR now
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between text-xs text-[#8b949e]">
          <span>ReviewAI — Built for hackathon 2024</span>
          <div className="flex items-center gap-1">
            <CheckCircle size={12} className="text-green-400" />
            <span>Powered by GPT-4o</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
