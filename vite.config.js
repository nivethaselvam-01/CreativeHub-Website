import dotenv from 'dotenv';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getEmailConfigStatus, sendInquiryEmail, verifySmtpConnection } from './server/emailService.js';

dotenv.config();

function attachApiMiddleware(server) {
  server.middlewares.use('/api/health', async (req, res, next) => {
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.setHeader('Allow', 'GET, OPTIONS');
      res.end();
      return;
    }
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('Allow', 'GET, OPTIONS');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
      return;
    }
    dotenv.config({ override: true });
    const shouldVerify = (req.url || '').includes('verify=1');
    const payload = shouldVerify
      ? await verifySmtpConnection()
      : { ok: true, ...getEmailConfigStatus() };
    res.statusCode = payload.ok ? 200 : 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(payload));
  });

  server.middlewares.use('/api/contact', (req, res, next) => {
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.setHeader('Allow', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.end();
      return;
    }
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('Allow', 'POST, OPTIONS');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
      return;
    }
    dotenv.config({ override: true });

    let raw = '';
    const MAX_BYTES = 100 * 1024;
    let tooLarge = false;

    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > MAX_BYTES) {
        tooLarge = true;
      }
    });

    req.on('end', async () => {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');

      if (tooLarge) {
        res.statusCode = 413;
        res.end(JSON.stringify({ ok: false, error: 'Request payload too large.' }));
        return;
      }

      let body = {};
      try {
        body = raw ? JSON.parse(raw) : {};
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }));
        return;
      }

      try {
        const result = await sendInquiryEmail(body);
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            ok: true,
            message: 'Enquiry email delivered successfully.',
            messageId: result.messageId,
          })
        );
      } catch (err) {
        res.statusCode = err.statusCode || 500;
        res.end(
          JSON.stringify({
            ok: false,
            error: err.message || 'Failed to send email. Please try again later.',
            ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
          })
        );
      }
    });
  });
}

function creativeHubApiPlugin() {
  return {
    name: 'creativehub-email-api',
    configureServer(server) {
      attachApiMiddleware(server);
    },
    configurePreviewServer(server) {
      attachApiMiddleware(server);
    },
  };
}

export default defineConfig({
  plugins: [react(), creativeHubApiPlugin()],
  server: {
    port: 5173,
    open: false,
    watch: {
      ignored: ['**/*.zip'],
    },
  },
});
