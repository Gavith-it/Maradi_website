# Form Submissions Fix & Project Restructuring — Design Spec

**Date:** 2026-03-25
**Project:** Maradi Website
**Status:** Draft

---

## Problem Statement

1. **Google Sheets integration is broken** — form submissions fail with `invalid_grant: account not found` because the `GOOGLE_PRIVATE_KEY` in the **Vercel Dashboard** is missing the `-----BEGIN PRIVATE KEY-----` / `-----END PRIVATE KEY-----` markers. The local `.env.local` file is correct.
2. **Monolithic API handler** — all backend logic (validation, rate limiting, Google Sheets, Google Chat) lives in a single `api/enquiry.ts` file, making it hard to extend for future endpoints.
3. **Security exposure** — the service account private key was shared in a conversation and should be rotated.

## Goals

- Fix Google Sheets integration so form submissions persist to the spreadsheet
- Modularize the backend into reusable `api/lib/` modules
- Rotate the exposed service account key
- Zero changes to frontend behavior or UI

## Non-Goals

- Changing the frontend form component (it works correctly)
- Adding new API endpoints
- Changing the Google Sheet structure or columns
- Adding a database layer
- Folder flattening (the project root at `maradi-website/` with `.git` is the correct structure; the parent `maradi website/` is just a filesystem organizer)

---

## Design

### 1. Project Structure (after changes)

```
maradi-website/                  ← project root (unchanged)
├── api/
│   ├── enquiry.ts               ← slim handler (validation + orchestration)
│   └── lib/
│       ├── types.ts             ← shared types (EnquiryData, ValidationResult)
│       ├── google-sheets.ts     ← Google Sheets client
│       ├── google-chat.ts       ← Google Chat webhook client
│       ├── validation.ts        ← input validation + honeypot
│       ├── rate-limit.ts        ← rate limiting logic
│       └── utils.ts             ← timestamp formatting, shared helpers
├── src/                         ← unchanged
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   └── test/
├── public/
├── .env.local                   ← already correct
├── .env.example                 ← NEW
├── package.json
├── vite.config.ts
└── ...config files
```

### 2. Backend Module Breakdown

#### `api/lib/types.ts`
- Exports `EnquiryData` type (name, phone, email, enquiryType, message)
- Exports `ValidationResult` type (discriminated union: valid/invalid)
- Single source of truth for shared types across all modules

#### `api/lib/google-sheets.ts`
- Exports `appendToSheet(row: string[]): Promise<void>`
- Handles Google Auth (service account credentials from env vars)
- Uses Google Sheets API v4 to append rows
- Range: `Sheet1!A:H`
- Throws on failure (caller handles error)

#### `api/lib/google-chat.ts`
- Exports `postToGoogleChat(data: EnquiryData & { timestamp: string }): Promise<void>`
- Sends formatted webhook message to Google Chat space
- Reads `GOOGLE_CHAT_WEBHOOK_URL` from env vars
- Silently returns if webhook URL is not configured
- Throws on failure (caller handles error)

#### `api/lib/validation.ts`
- Exports `validateEnquiry(body: unknown): ValidationResult`
- Returns `{ valid: true, data: EnquiryData }` or `{ valid: false, error: string, statusCode: number }`
- Validates: required fields, email regex, phone regex
- Detects honeypot submissions (returns `{ valid: false, statusCode: 200 }` for silent rejection)

#### `api/lib/rate-limit.ts`
- Exports `isRateLimited(ip: string): boolean`
- In-memory store, 5 requests per IP per hour
- Configurable constants for limit and window

#### `api/lib/utils.ts`
- Exports `getTimestamp(): string`
- Formats current time in IST (Asia/Kolkata) for sheet rows and chat messages

#### `api/enquiry.ts` (slim handler)
- Imports from all `lib/` modules
- Flow: extract IP → rate limit check → validate → execute (sheets + chat in parallel via `Promise.allSettled`) → respond
- Only handles HTTP request/response, no inline business logic

#### Error contract
- `appendToSheet` and `postToGoogleChat` throw on failure
- `enquiry.ts` uses `Promise.allSettled` to handle both independently
- Sheet failure returns 500 to the user; Chat failure is logged but does not fail the request
- This matches the existing behavior

### 3. Environment Variables Fix

#### `.env.local` (local development)
- Already correct — no changes needed

#### Vercel Dashboard (manual — Sharun)
- Update `GOOGLE_PRIVATE_KEY` to include the full key with `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----\n` markers, **without surrounding quotes**

#### `.env.example` (new file, committed to git)
```
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-sa@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-sheet-id
GOOGLE_CHAT_WEBHOOK_URL=https://chat.googleapis.com/v1/spaces/...
```

### 4. Security

- `.gitignore` already covers `.env.local` via the `*.local` pattern (line 13)
- Rotate the service account private key in Google Cloud Console (manual step)
- Update both `.env.local` and Vercel Dashboard with the new key (manual step)

### 5. Frontend

- No changes required
- API contract (POST `/api/enquiry`, request/response shape) remains identical
- `ContactSection.tsx` continues to work as-is

### 6. Known Limitations

- **In-memory rate limiter is unreliable on Vercel** — serverless functions are stateless and ephemeral. Each cold start creates a fresh `Map`, so rate limiting resets frequently. This is the existing behavior and not a regression. A future improvement could use Vercel KV or Upstash Redis for persistent rate limiting.

---

## Data Flow

```
User Form (ContactSection.tsx)
    │
    ▼
POST /api/enquiry (enquiry.ts)
    │
    ├─► rate-limit.ts → reject if > 5/hour
    ├─► validation.ts → reject if invalid / honeypot
    │
    └─► Promise.allSettled
         ├─► google-sheets.ts → append row to Sheet
         └─► google-chat.ts  → send webhook notification
    │
    ▼
JSON Response → Frontend Toast
```

---

## Task Breakdown

Tasks are ordered bug-fix-first, restructure-second to minimize risk.

### Phase 1: Fix the bug

| # | Task | Owner | Type |
|---|------|-------|------|
| 1 | Update `GOOGLE_PRIVATE_KEY` in Vercel Dashboard (add BEGIN/END markers) | Sharun | Bug fix |
| 2 | Test form submission to verify Sheets works | Both | Verification |

### Phase 2: Restructure backend

| # | Task | Owner | Type |
|---|------|-------|------|
| 3 | Create `api/lib/types.ts` | Claude | Restructure |
| 4 | Create `api/lib/utils.ts` | Claude | Restructure |
| 5 | Create `api/lib/rate-limit.ts` | Claude | Restructure |
| 6 | Create `api/lib/validation.ts` | Claude | Restructure |
| 7 | Create `api/lib/google-sheets.ts` | Claude | Restructure |
| 8 | Create `api/lib/google-chat.ts` | Claude | Restructure |
| 9 | Refactor `api/enquiry.ts` to use lib modules | Claude | Restructure |
| 10 | Create `.env.example` | Claude | New file |
| 11 | Test form submission end-to-end | Both | Verification |

### Phase 3: Security (after everything works)

| # | Task | Owner | Type |
|---|------|-------|------|
| 12 | Rotate service account key in Google Cloud Console | Sharun | Security |
| 13 | Update `.env.local` and Vercel Dashboard with new key | Sharun | Security |
| 14 | Final end-to-end test | Both | Verification |
