import type { VercelRequest, VercelResponse } from "@vercel/node";
import { google } from "googleapis";

// In-memory rate limiting store
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT;
}

function getTimestamp(): string {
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

async function appendToSheet(row: string[]) {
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

async function postToGoogleChat(data: {
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
  timestamp: string;
}) {
  const webhookUrl = process.env.GOOGLE_CHAT_WEBHOOK_URL;
  if (!webhookUrl) return;

  const text = [
    "\u{1F514} *New Website Enquiry*",
    `Name: ${data.name} | Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Type: ${data.enquiryType}`,
    `Message: "${data.message || "—"}"`,
    `Submitted: ${data.timestamp}`,
  ].join("\n");

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
}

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

  const { name, phone, email, enquiryType, message, _honeypot } = req.body || {};

  // Honeypot check — reject silently
  if (_honeypot) {
    return res.status(200).json({ success: true });
  }

  // Validation
  if (!name || !phone || !email || !enquiryType) {
    return res.status(400).json({ error: "Name, phone, email, and enquiry type are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address." });
  }

  const phoneRegex = /^[+\d\s()-]{7,20}$/;
  if (!phoneRegex.test(phone)) {
    return res.status(400).json({ error: "Invalid phone number." });
  }

  const timestamp = getTimestamp();
  const row = [timestamp, name, phone, email, enquiryType, message || "", "", ""];

  try {
    const results = await Promise.allSettled([
      appendToSheet(row),
      postToGoogleChat({ name, phone, email, enquiryType, message, timestamp }),
    ]);

    const sheetResult = results[0];
    const chatResult = results[1];

    if (sheetResult.status === "rejected") {
      console.error("Google Sheets error:", sheetResult.reason?.message || sheetResult.reason);
      return res.status(500).json({ error: "Failed to save enquiry. Please try again." });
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
