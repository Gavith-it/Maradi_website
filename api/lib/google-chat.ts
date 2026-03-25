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
