import type { VercelRequest, VercelResponse } from "@vercel/node";
import { isRateLimited } from "./_lib/rate-limit";
import { validateEnquiry } from "./_lib/validation";
import { appendToSheet } from "./_lib/google-sheets";
import { postToGoogleChat } from "./_lib/google-chat";
import { getTimestamp } from "./_lib/utils";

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

  if (result.valid === false) {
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
