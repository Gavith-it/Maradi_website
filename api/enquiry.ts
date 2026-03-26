import type { VercelRequest, VercelResponse } from '@vercel/node';

const rateLimit = new Map<string, { count: number; resetAt: number }>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, email, enquiryType, message, _honeypot } = req.body;

  // Honeypot
  if (_honeypot) {
    return res.status(200).json({ success: true });
  }

  // Rate limit by IP
  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 'unknown';
  const now = Date.now();
  const limit = rateLimit.get(ip);
  if (limit && limit.resetAt > now && limit.count >= 5) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }
  if (!limit || limit.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + 60000 });
  } else {
    limit.count++;
  }

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const validTypes = ['General', 'Product Enquiry', 'Wholesale/Stockist', 'Showroom Visit'];
  if (enquiryType && !validTypes.includes(enquiryType)) {
    return res.status(400).json({ error: 'Invalid enquiry type.' });
  }

  try {
    // TODO: Integrate with Resend/SendGrid when API key is available
    console.log('Enquiry received:', { name, phone, email, enquiryType, message });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Enquiry submission error:', error);
    return res.status(500).json({ error: 'Failed to submit enquiry. Please try again.' });
  }
}
