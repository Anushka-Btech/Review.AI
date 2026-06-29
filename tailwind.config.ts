import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        "surface-1": "hsl(var(--surface-1))",
        "surface-2": "hsl(var(--surface-2))",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        critical: { DEFAULT: "#f85149", muted: "rgba(248,81,73,0.15)" },
        high: { DEFAULT: "#e3b341", muted: "rgba(227,179,65,0.15)" },
        medium: { DEFAULT: "#388bfd", muted: "rgba(56,139,253,0.15)" },
        low: { DEFAULT: "#3fb950", muted: "rgba(63,185,80,0.15)" },
      },
      animation: {
        "fade-up": "fadeUp 0.4s ease forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "shimmer": "shimmer 1.5s infinite",
        "score-fill": "scoreFill 1s ease forwards",
        "typewriter": "typewriter 2s steps(40) forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scoreFill: {
          from: { "stroke-dashoffset": "251" },
          to: { "stroke-dashoffset": "var(--target-offset)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
