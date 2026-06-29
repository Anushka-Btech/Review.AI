"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 glass border-b border-[#30363d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#388bfd] to-[#bc8cff] flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 1L13 4V10L7 13L1 10V4L7 1Z"
                stroke="white"
                strokeWidth="1.2"
                fill="none"
              />
              <circle cx="7" cy="7" r="2" fill="white" />
            </svg>
          </div>
          <span className="font-semibold text-[#e6edf3] text-sm">
            Review<span className="text-[#388bfd]">AI</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm transition-colors",
              pathname === "/"
                ? "text-[#e6edf3] bg-white/5"
                : "text-[#8b949e] hover:text-[#e6edf3]"
            )}
          >
            Home
          </Link>
          <Link
            href="/review"
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm transition-colors",
              pathname === "/review"
                ? "text-[#e6edf3] bg-white/5"
                : "text-[#8b949e] hover:text-[#e6edf3]"
            )}
          >
            Review
          </Link>
        </nav>

        {/* CTA */}
        <Link
          href="/review"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-[#388bfd] hover:bg-[#58a6ff] text-white transition-colors"
        >
          Start Review
        </Link>
      </div>
    </header>
  );
}
