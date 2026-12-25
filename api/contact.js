import { sendInquiryEmail } from '../server/emailService.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    const result = await sendInquiryEmail(req.body || {});
    return res.status(200).json({
      ok: true,
      message: 'Enquiry email delivered successfully.',
      messageId: result.messageId,
    });
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({
      ok: false,
      error: err.message || 'Failed to send email. Please try again later.',
      ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
    });
  }
}
