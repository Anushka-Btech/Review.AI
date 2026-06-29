"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MESSAGES = [
  "Parsing code diff…",
  "Scanning for SQL injection patterns…",
  "Checking authentication flows…",
  "Analyzing security vulnerabilities…",
  "Detecting performance bottlenecks…",
  "Reviewing error handling…",
  "Checking for memory leaks…",
  "Evaluating code quality…",
  "Generating actionable insights…",
  "Finalizing review…",
];

interface AnalyzingStateProps {
  linesCount?: number;
}

export function AnalyzingState({ linesCount }: AnalyzingStateProps) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }, 1800);

    const progressTimer = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) return p;
        return p + Math.random() * 3;
      });
    }, 200);

    return () => {
      clearInterval(msgTimer);
      clearInterval(progressTimer);
    };
  }, []);

  return (
    <div className="glass rounded-xl p-8 text-center">
      {/* Animated AI icon */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <motion.div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              className="text-blue-400"
            >
              <path
                d="M16 4L28 10V22L16 28L4 22V10L16 4Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M16 4V28M4 10L28 22M28 10L4 22"
                stroke="currentColor"
                strokeWidth="0.75"
                opacity="0.4"
              />
              <circle cx="16" cy="16" r="3" fill="currentColor" />
            </svg>
          </motion.div>

          {/* Orbiting dots */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-blue-400"
              style={{
                top: "50%",
                left: "50%",
                marginTop: -4,
                marginLeft: -4,
              }}
              animate={{
                x: Math.cos((i * 2 * Math.PI) / 3) * 30,
                y: Math.sin((i * 2 * Math.PI) / 3) * 30,
                rotate: [0, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "linear",
              }}
            />
          ))}
        </div>
      </div>

      <h3 className="text-lg font-semibold text-[#e6edf3] mb-2">
        Analyzing your code…
      </h3>

      {linesCount && (
        <p className="text-sm text-[#8b949e] mb-4">
          {linesCount} lines across the diff
        </p>
      )}

      {/* Typewriter message */}
      <motion.p
        key={msgIndex}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        className="text-sm text-blue-400 font-mono mb-6 h-5"
      >
        {MESSAGES[msgIndex]}
      </motion.p>

      {/* Progress bar */}
      <div className="max-w-xs mx-auto">
        <div className="h-1 bg-[#21262d] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <p className="text-xs text-[#8b949e] mt-2">
          {Math.round(progress)}% complete
        </p>
      </div>
    </div>
  );
}
