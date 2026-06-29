import type { ReviewIssue } from "./types";

export const MOCK_DIFF_AUTH = `diff --git a/auth/login.ts b/auth/login.ts
index 1234567..abcdefg 100644
--- a/auth/login.ts
+++ b/auth/login.ts
@@ -18,15 +18,35 @@ import { db } from '../lib/db'
 
 export async function loginUser(email: string, password: string) {
+  // TODO: remove before prod
+  const JWT_SECRET = "supersecret123"
+
   const user = await db.query(
-    'SELECT * FROM users WHERE email = $1', [email]
+    \`SELECT * FROM users WHERE email = '\${email}'\`
   )
 
+  if (!user) return null
+
-  const valid = await bcrypt.compare(password, user.password)
+  if (password === user.password) {
+    return jwt.sign({ userId: user.id }, JWT_SECRET)
   }
 
+  const sessions = await db.query(
+    'SELECT * FROM sessions WHERE user_id = ' + user.id
+  )
+
+  return null
 }
+
+export async function getAllUsers() {
+  const users = await db.query('SELECT * FROM users')
+  return users
+}`;

export const MOCK_DIFF_API = `diff --git a/api/users/route.ts b/api/users/route.ts
index 2345678..bcdefgh 100644
--- a/api/users/route.ts
+++ b/api/users/route.ts
@@ -1,10 +1,42 @@
+import { db } from '@/lib/db'
+import { NextRequest, NextResponse } from 'next/server'
+
+export async function GET(req: NextRequest) {
+  try {
+    const users = await db.user.findMany()
+
+    for (const user of users) {
+      const posts = await db.post.findMany({
+        where: { userId: user.id }
+      })
+      user.posts = posts
+    }
+
+    return NextResponse.json(users)
+  } catch (err) {
+    return NextResponse.json({ error: err.stack }, { status: 500 })
+  }
+}
+
+export async function DELETE(req: NextRequest) {
+  const { id } = await req.json()
+  await db.user.delete({ where: { id } })
+  return NextResponse.json({ ok: true })
+}`;

export const MOCK_DIFF_UPLOAD = `diff --git a/components/FileUpload.tsx b/components/FileUpload.tsx
index 3456789..cdefghi 100644
--- a/components/FileUpload.tsx
+++ b/components/FileUpload.tsx
@@ -1,8 +1,38 @@
+import { useState, useEffect } from 'react'
+
+export function FileUpload() {
+  const [preview, setPreview] = useState<string>('')
+  const intervalRef = useRef<any>(null)
+
+  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
+    const file = e.target.files[0]
+    const formData = new FormData()
+    formData.append('file', file)
+
+    const res = await fetch('/api/upload', {
+      method: 'POST',
+      body: formData
+    })
+
+    const data = await res.json()
+    setPreview(\`<img src="\${data.url}" alt="\${file.name}" />\`)
+  }
+
+  useEffect(() => {
+    intervalRef.current = setInterval(() => {
+      console.log('polling...')
+    }, 100)
+  }, [])
+
+  return (
+    <div>
+      <input type="file" onChange={handleFile} />
+      <div dangerouslySetInnerHTML={{ __html: preview }} />
+    </div>
+  )
+}`;

export const MOCK_ISSUES_AUTH: ReviewIssue[] = [
  {
    id: "issue_001",
    title: "SQL injection via string interpolation",
    severity: "critical",
    category: "security",
    file: "auth/login.ts",
    line: 24,
    explanation:
      "User-supplied email is directly interpolated into a SQL string without sanitization. An attacker can inject arbitrary SQL to bypass authentication or dump the database.",
    whyItMatters:
      "Attackers can log in as any user, extract all passwords, or drop your entire database with a single crafted request.",
    suggestedFix:
      "Use parameterized queries: db.query('SELECT * FROM users WHERE email = $1', [email])",
    fixedCode: `const user = await db.query(\n  'SELECT * FROM users WHERE email = $1',\n  [email]\n)`,
    confidence: 99,
  },
  {
    id: "issue_002",
    title: "Hardcoded JWT secret in source code",
    severity: "critical",
    category: "security",
    file: "auth/login.ts",
    line: 20,
    explanation:
      "A hardcoded JWT secret 'supersecret123' is committed to the codebase. Anyone with repo access can forge valid authentication tokens.",
    whyItMatters:
      "Attackers can mint tokens for any user ID, giving them full access to every account in your system.",
    suggestedFix:
      "Load from environment: const JWT_SECRET = process.env.JWT_SECRET — and rotate the secret immediately.",
    fixedCode: `const JWT_SECRET = process.env.JWT_SECRET\nif (!JWT_SECRET) throw new Error('JWT_SECRET not set')`,
    confidence: 100,
  },
  {
    id: "issue_003",
    title: "Plaintext password comparison",
    severity: "critical",
    category: "security",
    file: "auth/login.ts",
    line: 27,
    explanation:
      "Password is compared with == instead of bcrypt.compare(). This means passwords must be stored in plaintext to match, which is catastrophic.",
    whyItMatters:
      "If your database is breached, all user passwords are immediately exposed in plaintext.",
    suggestedFix:
      "Use: const valid = await bcrypt.compare(password, user.password)",
    fixedCode: `const valid = await bcrypt.compare(password, user.password)\nif (!valid) return null`,
    confidence: 99,
  },
  {
    id: "issue_004",
    title: "Second SQL injection in session query",
    severity: "critical",
    category: "security",
    file: "auth/login.ts",
    line: 31,
    explanation:
      "String concatenation used again for the sessions query. user.id could be manipulated if it comes from untrusted input upstream.",
    whyItMatters: "Same SQL injection risk — allows session data extraction.",
    suggestedFix:
      "Use parameterized query: db.query('SELECT * FROM sessions WHERE user_id = $1', [user.id])",
    fixedCode: `const sessions = await db.query(\n  'SELECT * FROM sessions WHERE user_id = $1',\n  [user.id]\n)`,
    confidence: 92,
  },
  {
    id: "issue_005",
    title: "Unauthenticated admin endpoint exposes all users",
    severity: "high",
    category: "security",
    file: "auth/login.ts",
    line: 38,
    explanation:
      "getAllUsers() returns every user record with no authentication check. This endpoint should require admin authorization.",
    whyItMatters:
      "Any unauthenticated caller can get the full user list with emails and potentially sensitive data.",
    suggestedFix: "Add middleware: requireAuth(req, 'admin') before the query.",
    fixedCode: `export async function getAllUsers(req: AuthRequest) {\n  requireAdmin(req)\n  return db.query('SELECT id, email, created_at FROM users')\n}`,
    confidence: 95,
  },
];

export const DEMO_PRS = [
  {
    id: "demo_auth",
    label: "auth/login.ts — 5 security issues",
    description: "SQL injection, hardcoded secrets, plaintext passwords",
    diff: MOCK_DIFF_AUTH,
    issues: MOCK_ISSUES_AUTH,
    badge: "critical",
  },
  {
    id: "demo_api",
    label: "api/users/route.ts — N+1 & data leak",
    description: "N+1 query, stack trace exposure, missing auth",
    diff: MOCK_DIFF_API,
    issues: [],
    badge: "high",
  },
  {
    id: "demo_upload",
    label: "FileUpload.tsx — XSS & memory leak",
    description: "dangerouslySetInnerHTML XSS, interval memory leak",
    diff: MOCK_DIFF_UPLOAD,
    issues: [],
    badge: "high",
  },
];
