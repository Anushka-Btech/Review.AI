import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewAI — AI-Powered Code Review",
  description:
    "Detect bugs, security vulnerabilities, and performance issues in your pull requests instantly with AI.",
  openGraph: {
    title: "ReviewAI",
    description: "AI-Powered Code Review for engineering teams",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
