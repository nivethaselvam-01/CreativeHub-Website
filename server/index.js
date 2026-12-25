import 'dotenv/config';
import http from 'node:http';
import { getEmailConfigStatus, sendInquiryEmail, verifySmtpConnection } from './emailService.js';

const PORT = Number(process.env.EMAIL_SERVER_PORT || 3001);
const HOST = process.env.EMAIL_SERVER_HOST || '127.0.0.1';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    const MAX_BYTES = 100 * 1024;

    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > MAX_BYTES) {
        reject(Object.assign(new Error('Request payload too large.'), { statusCode: 413 }));
        req.destroy();
      }
    });

    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error('Invalid JSON request body.'), { statusCode: 400 }));
      }
    });

    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '').split('?')[0];

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method === 'GET' && urlPath === '/api/health') {
    const shouldVerify = (req.url || '').includes('verify=1');
    const payload = shouldVerify
      ? await verifySmtpConnection()
      : { ok: true, ...getEmailConfigStatus() };
    sendJson(res, payload.ok ? 200 : 502, payload);
    return;
  }

  if (urlPath === '/api/contact' && req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/contact') {
    try {
      const body = await readJsonBody(req);
      const result = await sendInquiryEmail(body);
      sendJson(res, 200, {
        ok: true,
        message: 'Enquiry email delivered successfully.',
        messageId: result.messageId,
      });
    } catch (err) {
      const status = err.statusCode || 500;
      sendJson(res, status, {
        ok: false,
        error: err.message || 'Failed to send email. Please try again later.',
        ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
      });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found.' });
});

server.listen(PORT, HOST, () => {
  console.log(`CreativeHub email server listening at http://${HOST}:${PORT}`);
});
