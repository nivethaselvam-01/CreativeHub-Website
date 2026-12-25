import nodemailer from 'nodemailer';

const DEFAULT_RECIPIENT = 'creativehubteam0@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_REGEX = /^[+\d\s().-]+$/;

export function validateInquiryPayload(payload = {}) {
  const name = String(payload.name ?? '').trim();
  const email = String(payload.email ?? '').trim();
  const phone = String(payload.phone ?? '').trim();
  const projectType = String(payload.projectType ?? payload.service ?? '').trim();
  const message = String(payload.message ?? '').trim();

  const errors = {};

  if (!name || name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = phone.replace(/\D/g, '');
  if (!phone || !PHONE_CHARS_REGEX.test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!projectType) {
    errors.service = 'Please select a project type.';
  }
  if (!message || message.length < 15) {
    errors.message = 'Please provide at least 15 characters describing your project.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, phone, projectType, message },
  };
}

function normalizeSmtpPassword(raw = '') {
  return raw.trim().replace(/^['"]|['"]$/g, '').replace(/\s+/g, '');
}

export function getEmailConfigStatus() {
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER?.trim() || '';
  const smtpPassRaw = process.env.SMTP_PASS?.trim() || '';
  const smtpPass = normalizeSmtpPassword(smtpPassRaw);
  const isPlaceholder =
    !smtpPass ||
    smtpPassRaw.toLowerCase().includes('your-16-char') ||
    smtpPassRaw.toLowerCase().includes('your-app-password');
  const isGmailHost = smtpHost.toLowerCase().includes('gmail.com');
  const looksLikeGmailAppPassword = /^[a-zA-Z]{16}$/.test(smtpPass);

  return {
    smtpConfigured: Boolean(smtpUser && !isPlaceholder),
    hasSmtpUser: Boolean(smtpUser),
    hasSmtpPass: Boolean(smtpPass && !isPlaceholder),
    smtpHost,
    smtpPort,
    isGmailHost,
    looksLikeGmailAppPassword: isGmailHost ? looksLikeGmailAppPassword : true,
    recipient: process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT,
  };
}

function createTransporter() {
  const smtpUser = process.env.SMTP_USER?.trim() || '';
  const smtpPass = normalizeSmtpPassword(process.env.SMTP_PASS || '');
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465;

  return {
    smtpUser,
    smtpHost,
    smtpPort,
    smtpSecure,
    transporter: nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    }),
  };
}

export async function verifySmtpConnection() {
  const status = getEmailConfigStatus();
  if (!status.smtpConfigured) {
    return {
      ok: false,
      ...status,
      error: 'SMTP_USER or SMTP_PASS is missing in .env.',
    };
  }

  const { transporter, smtpHost, smtpPort, smtpUser } = createTransporter();
  try {
    await transporter.verify();
    return { ok: true, ...status, verified: true };
  } catch (err) {
    console.error('[CreativeHub SMTP Verify Error]', {
      timestamp: new Date().toISOString(),
      host: smtpHost,
      port: smtpPort,
      user: smtpUser,
      code: err?.code,
      responseCode: err?.responseCode,
      message: err?.message,
    });
    return {
      ok: false,
      ...status,
      verified: false,
      code: err?.code || 'SMTP_ERROR',
      error:
        err?.code === 'EAUTH'
          ? 'Gmail rejected SMTP_USER / SMTP_PASS (535 BadCredentials). Generate a 16-letter Google App Password under creativehubteam0@gmail.com with 2-Step Verification enabled.'
          : err?.message || 'SMTP verification failed.',
    };
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendInquiryEmail(rawPayload) {
  const validation = validateInquiryPayload(rawPayload);
  if (!validation.isValid) {
    const err = new Error('Please fix the highlighted form fields and try again.');
    err.statusCode = 400;
    err.fieldErrors = validation.errors;
    throw err;
  }

  const status = getEmailConfigStatus();
  if (!status.smtpConfigured) {
    const err = new Error(
      'Email delivery is not configured yet. Create a .env file with SMTP_USER=creativehubteam0@gmail.com and SMTP_PASS set to your 16-letter Google App Password, then restart the dev server.'
    );
    err.statusCode = 503;
    throw err;
  }

  const { smtpUser, smtpHost, smtpPort, transporter } = createTransporter();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const fromEmail = process.env.SMTP_FROM?.trim() || `CreativeHub Website <${smtpUser}>`;

  const { name, email, phone, projectType, message } = validation.data;

  const subject = `New CreativeHub Project Enquiry: ${projectType} — ${name}`;

  const textBody = [
    'New Project Enquiry from CreativeHub Website',
    '============================================',
    `Customer Name : ${name}`,
    `Email Address : ${email}`,
    `Phone Number  : ${phone}`,
    `Project Type  : ${projectType}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #071e17; border: 1px solid #d5eae0; border-radius: 14px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #022c22, #059669); padding: 24px 28px; color: #ffffff;">
        <h2 style="margin: 0; font-size: 20px;">New Project Enquiry — CreativeHub</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #d1fae5;">Received via the CreativeHub website contact form</p>
      </div>
      <div style="padding: 24px 28px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #344e45; width: 140px;">Customer Name</td>
            <td style="padding: 8px 0; color: #071e17;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #344e45;">Email Address</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #059669;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #344e45;">Phone Number</td>
            <td style="padding: 8px 0; color: #071e17;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #344e45;">Project Type</td>
            <td style="padding: 8px 0;"><strong style="color: #047857;">${escapeHtml(projectType)}</strong></td>
          </tr>
        </table>
        <div style="padding: 16px; background: #f5fbf8; border: 1px solid #d5eae0; border-radius: 10px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #047857; margin-bottom: 8px;">Project Details</div>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.65; color: #071e17;">${escapeHtml(message)}</p>
        </div>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: `${name} <${email}>`,
      subject,
      text: textBody,
      html: htmlBody,
    });

    if (!info.accepted || info.accepted.length === 0) {
      const err = new Error('The email provider did not accept the message for delivery.');
      err.statusCode = 502;
      throw err;
    }

    return {
      messageId: info.messageId,
      accepted: info.accepted,
      recipient: toEmail,
    };
  } catch (smtpErr) {
    console.error('[CreativeHub Email Error]', {
      timestamp: new Date().toISOString(),
      host: smtpHost,
      port: smtpPort,
      user: smtpUser,
      code: smtpErr?.code,
      responseCode: smtpErr?.responseCode,
      looksLikeGmailAppPassword: status.looksLikeGmailAppPassword,
      message: smtpErr?.message || String(smtpErr),
    });

    if (smtpErr.statusCode) {
      throw smtpErr;
    }

    if (smtpErr.code === 'EAUTH') {
      const err = new Error(
        'Gmail rejected the SMTP login (535 BadCredentials). Please verify SMTP_USER is creativehubteam0@gmail.com and SMTP_PASS is a 16-letter Google App Password generated with 2-Step Verification enabled.'
      );
      err.statusCode = 502;
      throw err;
    }

    if (smtpErr.code === 'ESOCKET' || smtpErr.code === 'ECONNECTION' || smtpErr.code === 'ETIMEDOUT') {
      const err = new Error(
        'Could not connect to the SMTP mail server. Please check your internet connection and SMTP_HOST/SMTP_PORT settings.'
      );
      err.statusCode = 502;
      throw err;
    }

    const err = new Error(
      'The email provider rejected the enquiry. Please verify your SMTP configuration or contact us via WhatsApp.'
    );
    err.statusCode = 502;
    throw err;
  }
}
