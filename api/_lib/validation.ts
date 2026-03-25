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
