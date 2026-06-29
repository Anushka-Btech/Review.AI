# ReviewAI — AI-Powered Code Review

> Lint catches syntax. ReviewAI catches disasters.

**Live demo:** [reviewai.vercel.app](https://reviewai.vercel.app)

![ReviewAI demo](https://placehold.co/800x400/0d1117/388bfd?text=ReviewAI+Demo)

## What it does

Paste a GitHub PR URL or code diff → AI analyzes for:
- 🔴 **Security vulnerabilities** (SQL injection, XSS, hardcoded secrets)
- 🟠 **Bugs** (unhandled exceptions, logic errors, race conditions)
- 🔵 **Performance issues** (N+1 queries, memory leaks)
- 🟣 **Code quality** (smells, missing types, readability)

Every issue gets: severity level, explanation, real-world impact, and a copy-paste fix.

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** + **Framer Motion**
- **OpenAI GPT-4o** (JSON mode)

## Quick start

```bash
# 1. Clone
git clone https://github.com/your-username/reviewai
cd reviewai

# 2. Install
npm install

# 3. Configure
cp .env.local.example .env.local
# Add your OPENAI_API_KEY to .env.local

# 4. Run
npm run dev
# Open http://localhost:3000
```

## Deploy to Vercel

```bash
npx vercel
# Add OPENAI_API_KEY as environment variable in Vercel dashboard
```

## Project structure

```
app/
  page.tsx              — Landing page
  review/page.tsx       — Main review interface
  api/analyze/route.ts  — AI analysis endpoint
  api/fetch-pr/route.ts — GitHub diff fetcher
components/
  PRInput.tsx           — URL/paste input with demo PRs
  DiffViewer.tsx        — Inline annotated diff
  IssueCard.tsx         — Expandable issue with fix
  RiskScore.tsx         — Animated risk gauge
  IssueSidebar.tsx      — Filterable issues list
  AnalyzingState.tsx    — AI loading animation
lib/
  types.ts              — TypeScript types
  prompts.ts            — AI system prompt
  mock-data.ts          — Demo PRs for presentation
  utils.ts              — Helpers
```

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | ✅ Yes | OpenAI API key for GPT-4o |
| `GITHUB_TOKEN` | ⬜ Optional | GitHub token for private repo PRs |

## License

MIT
