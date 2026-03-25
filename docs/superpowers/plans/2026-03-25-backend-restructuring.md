# Backend Restructuring Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Split the monolithic `api/enquiry.ts` into modular `api/lib/` files for maintainability and future extensibility.

**Architecture:** Extract each concern (types, utils, rate-limiting, validation, Google Sheets, Google Chat) into its own module under `api/lib/`. The handler `api/enquiry.ts` becomes a slim orchestrator that imports from these modules. All behavior stays identical — this is a pure refactor.

**Tech Stack:** TypeScript, Vercel Serverless Functions, googleapis, vitest

**Spec:** `docs/superpowers/specs/2026-03-25-form-submissions-fix-design.md`

---

## File Structure

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `api/lib/types.ts` | Shared types: `EnquiryData`, `ValidationResult` |
| Create | `api/lib/utils.ts` | `getTimestamp()` — IST date formatting |
| Create | `api/lib/rate-limit.ts` | `isRateLimited(ip)` — in-memory rate limiter |
| Create | `api/lib/validation.ts` | `validateEnquiry(body)` — input validation + honeypot |
| Create | `api/lib/google-sheets.ts` | `appendToSheet(row)` — Google Sheets API client |
| Create | `api/lib/google-chat.ts` | `postToGoogleChat(data)` — Google Chat webhook |
| Modify | `api/enquiry.ts` | Slim handler importing from `lib/` |
| Create | `.env.example` | Env var template (no secrets) |

---

### Task 1: Create shared types

**Files:**
- Create: `api/lib/types.ts`

- [ ] **Step 1: Create `api/lib/` directory and types file**

```typescript
// api/lib/types.ts

export type EnquiryData = {
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
};

export type ValidationResult =
  | { valid: true; data: EnquiryData }
  | { valid: false; error: string; statusCode: number };
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `cd maradi-website && npx tsc --noEmit api/lib/types.ts`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add api/lib/types.ts
git commit -m "refactor: add shared types for enquiry API"
```

---

### Task 2: Create utils module

**Files:**
- Create: `api/lib/utils.ts`

- [ ] **Step 1: Create utils file with `getTimestamp`**

Extract from `api/enquiry.ts:22-32`:

```typescript
// api/lib/utils.ts

export function getTimestamp(): string {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
```

- [ ] **Step 2: Commit**

```bash
git add api/lib/utils.ts
git commit -m "refactor: extract getTimestamp to api/lib/utils"
```

---

### Task 3: Create rate-limit module

**Files:**
- Create: `api/lib/rate-limit.ts`

- [ ] **Step 1: Create rate-limit file**

Extract from `api/enquiry.ts:4-20`:

```typescript
// api/lib/rate-limit.ts

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT;
}
```

- [ ] **Step 2: Commit**

```bash
git add api/lib/rate-limit.ts
git commit -m "refactor: extract rate limiter to api/lib/rate-limit"
```

---

### Task 4: Create validation module

**Files:**
- Create: `api/lib/validation.ts`

- [ ] **Step 1: Create validation file**

Extract and restructure from `api/enquiry.ts:95-115`:

```typescript
// api/lib/validation.ts

import type { ValidationResult } from "./types";

export function validateEnquiry(body: unknown): ValidationResult {
  const { name, phone, email, enquiryType, message, _honeypot } =
    (body as Record<string, string>) || {};

  // Honeypot check — silent rejection
  if (_honeypot) {
    return { valid: false, error: "", statusCode: 200 };
  }

  if (!name || !phone || !email || !enquiryType) {
    return {
      valid: false,
      error: "Name, phone, email, and enquiry type are required.",
      statusCode: 400,
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: "Invalid email address.", statusCode: 400 };
  }

  const phoneRegex = /^[+\d\s()-]{7,20}$/;
  if (!phoneRegex.test(phone)) {
    return { valid: false, error: "Invalid phone number.", statusCode: 400 };
  }

  return {
    valid: true,
    data: { name, phone, email, enquiryType, message: message || "" },
  };
}
```

- [ ] **Step 2: Commit**

```bash
git add api/lib/validation.ts
git commit -m "refactor: extract validation to api/lib/validation"
```

---

### Task 5: Create Google Sheets module

**Files:**
- Create: `api/lib/google-sheets.ts`

- [ ] **Step 1: Create google-sheets file**

Extract from `api/enquiry.ts:34-51`:

```typescript
// api/lib/google-sheets.ts

import { google } from "googleapis";

export async function appendToSheet(row: string[]): Promise<void> {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: "Sheet1!A:H",
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [row] },
  });
}
```

- [ ] **Step 2: Commit**

```bash
git add api/lib/google-sheets.ts
git commit -m "refactor: extract Google Sheets client to api/lib/google-sheets"
```

---

### Task 6: Create Google Chat module

**Files:**
- Create: `api/lib/google-chat.ts`

- [ ] **Step 1: Create google-chat file**

Extract from `api/enquiry.ts:53-78`:

```typescript
// api/lib/google-chat.ts

import type { EnquiryData } from "./types";

export async function postToGoogleChat(
  data: EnquiryData & { timestamp: string }
): Promise<void> {
  const webhookUrl = process.env.GOOGLE_CHAT_WEBHOOK_URL;
  if (!webhookUrl) return;

  const text = [
    "\u{1F514} *New Website Enquiry*",
    `Name: ${data.name} | Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Type: ${data.enquiryType}`,
    `Message: "${data.message || "\u2014"}"`,
    `Submitted: ${data.timestamp}`,
  ].join("\n");

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
}
```

- [ ] **Step 2: Commit**

```bash
git add api/lib/google-chat.ts
git commit -m "refactor: extract Google Chat webhook to api/lib/google-chat"
```

---

### Task 7: Refactor enquiry.ts to use lib modules

**Files:**
- Modify: `api/enquiry.ts` (full rewrite)

- [ ] **Step 1: Replace `api/enquiry.ts` with slim handler**

```typescript
// api/enquiry.ts

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { isRateLimited } from "./lib/rate-limit";
import { validateEnquiry } from "./lib/validation";
import { appendToSheet } from "./lib/google-sheets";
import { postToGoogleChat } from "./lib/google-chat";
import { getTimestamp } from "./lib/utils";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Rate limiting
  const ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
    req.socket.remoteAddress ||
    "unknown";

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  // Validate input
  const result = validateEnquiry(req.body);

  if (!result.valid) {
    if (result.statusCode === 200) {
      // Honeypot — silent success
      return res.status(200).json({ success: true });
    }
    return res.status(result.statusCode).json({ error: result.error });
  }

  const { data } = result;
  const timestamp = getTimestamp();
  const row = [timestamp, data.name, data.phone, data.email, data.enquiryType, data.message, "", ""];

  try {
    const results = await Promise.allSettled([
      appendToSheet(row),
      postToGoogleChat({ ...data, timestamp }),
    ]);

    const sheetResult = results[0];
    const chatResult = results[1];

    if (sheetResult.status === "rejected") {
      const errMsg = sheetResult.reason?.message || String(sheetResult.reason);
      console.error("Google Sheets error:", errMsg);
      return res.status(500).json({ error: "Sheet error: " + errMsg });
    }

    if (chatResult.status === "rejected") {
      console.error("Google Chat error:", chatResult.reason?.message || chatResult.reason);
    }

    return res.status(200).json({ success: true });
  } catch (err: any) {
    console.error("Enquiry submission failed:", err?.message || err);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit --esModuleInterop --moduleResolution node --module commonjs api/enquiry.ts`
Expected: No errors (or only non-blocking warnings from node_modules)

- [ ] **Step 3: Commit**

```bash
git add api/enquiry.ts
git commit -m "refactor: slim down enquiry handler to use lib modules"
```

---

### Task 8: Create .env.example

**Files:**
- Create: `.env.example`

- [ ] **Step 1: Create env template**

```
# Google Sheets integration
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-sa@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-sheet-id

# Google Chat webhook
GOOGLE_CHAT_WEBHOOK_URL=https://chat.googleapis.com/v1/spaces/...
```

- [ ] **Step 2: Commit**

```bash
git add .env.example
git commit -m "docs: add .env.example template"
```

---

### Task 9: Deploy and verify end-to-end

**Files:** None (verification only)

- [ ] **Step 1: Deploy to Vercel**

Run: `vercel --prod`
Expected: Successful deployment

- [ ] **Step 2: Test form submission on live site**

Submit a test enquiry via the website contact form. Verify:
1. Green success toast appears
2. New row appears in Google Sheet
3. Google Chat notification is received

- [ ] **Step 3: Final commit (if any fixes needed)**

```bash
git add -A
git commit -m "fix: address deployment issues from restructuring"
```
