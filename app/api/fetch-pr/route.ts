import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const prUrl = searchParams.get("url");

  if (!prUrl) {
    return NextResponse.json({ error: "url param required" }, { status: 400 });
  }

  // Parse GitHub PR URL: https://github.com/owner/repo/pull/123
  const match = prUrl.match(
    /github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/
  );
  if (!match) {
    return NextResponse.json(
      { error: "Invalid GitHub PR URL. Expected: github.com/owner/repo/pull/123" },
      { status: 400 }
    );
  }

  const [, owner, repo, prNumber] = match;

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github.v3.diff",
      "User-Agent": "ReviewAI/1.0",
    };

    if (process.env.GITHUB_TOKEN) {
      headers["Authorization"] = `token ${process.env.GITHUB_TOKEN}`;
    }

    // Fetch PR diff
    const diffRes = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`,
      { headers }
    );

    if (!diffRes.ok) {
      return NextResponse.json(
        { error: `GitHub API error: ${diffRes.status} ${diffRes.statusText}` },
        { status: diffRes.status }
      );
    }

    const diff = await diffRes.text();

    // Fetch PR metadata
    const metaHeaders: HeadersInit = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "ReviewAI/1.0",
    };
    if (process.env.GITHUB_TOKEN) {
      metaHeaders["Authorization"] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const metaRes = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`,
      { headers: metaHeaders }
    );

    let meta = {
      title: `PR #${prNumber}`,
      author: "unknown",
      additions: 0,
      deletions: 0,
      changed_files: 1,
    };

    if (metaRes.ok) {
      const metaJson = await metaRes.json();
      meta = {
        title: metaJson.title,
        author: metaJson.user?.login || "unknown",
        additions: metaJson.additions || 0,
        deletions: metaJson.deletions || 0,
        changed_files: metaJson.changed_files || 1,
      };
    }

    return NextResponse.json({ diff, meta });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Fetch failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
