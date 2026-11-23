import path from 'path';
import nodemailer, { type TransportOptions } from 'nodemailer';

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailConfigError';
  }
}

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailDeliveryError';
  }
}

export interface EnquiryEmailInput {
  id: string;
  createdAt: string;
  kind: 'general' | 'quote' | 'product';
  fullName: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  productSlug: string;
  productName: string;
  message: string;
  pageUrl: string;
}

export interface CareerAttachmentInput {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface CareerEmailInput {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experience: number;
  skills: string;
  message: string;
  attachments: CareerAttachmentInput[];
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeFilename(rawName: string): string {
  const base = path.basename(rawName || 'attachment');
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/^\.+/, '');
  return cleaned.slice(0, 120) || 'attachment';
}

export function getEnquiryRecipient(): string {
  return (process.env.ENQUIRY_RECIPIENT_EMAIL || 'dicsblr@gmail.com').trim();
}

export function getCareersRecipient(): string {
  return (process.env.CAREERS_RECIPIENT_EMAIL || 'hr@dicsglobal.com').trim();
}

function parseSenderIdentity(rawFrom: string): {
  name?: string;
  email: string;
} {
  const trimmed = stripHeaderControls(rawFrom);
  const angleMatch = trimmed.match(/^(.*)<([^<>@\s]+@[^<>@\s]+)>$/);
  if (angleMatch) {
    const name = angleMatch[1].trim().replace(/^["']|["']$/g, '');
    const email = angleMatch[2].trim();
    return name ? { name, email } : { email };
  }
  const spaceMatch = trimmed.match(/^(.*?)\s+([^\s<>@]+@[^\s<>@]+)$/);
  if (spaceMatch) {
    const name = spaceMatch[1].trim().replace(/^["']|["']$/g, '');
    const email = spaceMatch[2].trim();
    return name ? { name, email } : { email };
  }
  return { email: trimmed };
}

function formatSenderAddress(rawFrom: string): string {
  const parsed = parseSenderIdentity(rawFrom);
  return parsed.name ? `${parsed.name} <${parsed.email}>` : parsed.email;
}

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim() ?? '';
  if (!apiKey) {
    return null;
  }
  const rawUser = process.env.SMTP_USER?.trim() ?? '';
  const fallbackUserEmail =
    rawUser.includes('@') && !rawUser.endsWith('@smtp-brevo.com')
      ? rawUser
      : '';
  const rawFrom =
    process.env.BREVO_SENDER_EMAIL?.trim() ||
    process.env.SMTP_FROM?.trim() ||
    fallbackUserEmail;

  if (!rawFrom || !rawFrom.includes('@')) {
    throw new EmailConfigError(
      'Brevo sender email is missing. Set SMTP_FROM (or BREVO_SENDER_EMAIL) to your verified Brevo sender email address.'
    );
  }

  return {
    apiKey,
    sender: parseSenderIdentity(rawFrom),
  };
}

function getSmtpConfig() {
  const user = process.env.SMTP_USER?.trim() ?? '';
  const pass = process.env.SMTP_PASS?.trim() ?? '';
  const host = process.env.SMTP_HOST?.trim() || (user && pass ? 'smtp.gmail.com' : '');
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const portEnv = Number(process.env.SMTP_PORT?.trim() || '0');

  const secure =
    secureEnv === 'true' || secureEnv === '1'
      ? true
      : secureEnv === 'false' || secureEnv === '0'
      ? false
      : portEnv === 465 || (!portEnv && host === 'smtp.gmail.com');

  const port = portEnv > 0 ? portEnv : secure ? 465 : 587;
  const rawFrom = process.env.SMTP_FROM?.trim() || user;
  const from = rawFrom ? formatSenderAddress(rawFrom) : 'no-reply@dicsglobal.com';
  const isLocalHost = host === '127.0.0.1' || host === 'localhost';

  if (!host || (!isLocalHost && (!user || !pass))) {
    throw new EmailConfigError(
      'Email service is not configured on the server. Please set BREVO_API_KEY + SMTP_FROM, or SMTP_USER and SMTP_PASS in Secrets.'
    );
  }

  return { host, port, secure, user, pass, from };
}

export function isSmtpConfigured(): boolean {
  try {
    if (getBrevoConfig()) return true;
  } catch {
    return false;
  }
  try {
    getSmtpConfig();
    return true;
  } catch {
    return false;
  }
}

export async function verifySmtpConnection(): Promise<{
  ready: boolean;
  reason?: string;
}> {
  try {
    const brevo = getBrevoConfig();
    if (brevo) {
      const res = await fetch('https://api.brevo.com/v3/account', {
        method: 'GET',
        headers: {
          'api-key': brevo.apiKey,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) {
        return { ready: true };
      }
      if (res.status === 401 || res.status === 403) {
        return {
          ready: false,
          reason: 'Brevo API key authentication failed (check BREVO_API_KEY)',
        };
      }
      return {
        ready: false,
        reason: `Brevo verification failed (HTTP ${res.status})`,
      };
    }

    const { transporter } = createTransporter();
    await transporter.verify();
    return { ready: true };
  } catch (err) {
    if (err instanceof EmailConfigError) {
      return { ready: false, reason: err.message };
    }
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    if (code === 'EAUTH') {
      return {
        ready: false,
        reason: 'SMTP authentication failed (check SMTP_USER and SMTP_PASS)',
      };
    }
    if (code === 'ETIMEDOUT' || code === 'ECONNREFUSED' || code === 'ENOTFOUND') {
      return {
        ready: false,
        reason: `Could not reach SMTP server (${code})`,
      };
    }
    return { ready: false, reason: 'Email service verification failed' };
  }
}

function createTransporter() {
  const cfg = getSmtpConfig();
  const transportOptions: TransportOptions & Record<string, unknown> = {
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  };

  if (cfg.user || cfg.pass) {
    transportOptions.auth = { user: cfg.user, pass: cfg.pass };
  }

  return {
    transporter: nodemailer.createTransport(transportOptions),
    from: cfg.from,
  };
}

function renderHtmlRows(rows: Array<[string, string]>) {
  return rows
    .filter(([, v]) => v.trim() !== '')
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:8px 12px;border:1px solid #d9e1ec;background:#f4f7fb;font-weight:600;width:210px;vertical-align:top;color:#12253e;">${escapeHtml(
            label
          )}</td>
          <td style="padding:8px 12px;border:1px solid #d9e1ec;color:#1f2937;white-space:pre-wrap;">${escapeHtml(
            value
          )}</td>
        </tr>`
    )
    .join('');
}

async function sendMailMessage(params: {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  attachments?: CareerAttachmentInput[];
}): Promise<void> {
  const brevo = getBrevoConfig();
  if (brevo) {
    const payload: Record<string, unknown> = {
      sender: brevo.sender,
      to: [{ email: params.to }],
      replyTo: { email: params.replyTo },
      subject: params.subject,
      textContent: params.text,
      htmlContent: params.html,
    };

    if (params.attachments && params.attachments.length > 0) {
      payload.attachment = params.attachments.map((att) => ({
        name: att.filename,
        content: att.content.toString('base64'),
      }));
    }

    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': brevo.apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Brevo API error (${res.status}): ${detail.slice(0, 300)}`);
    }
    return;
  }

  const { transporter, from } = createTransporter();
  await transporter.sendMail({
    from,
    to: params.to,
    replyTo: params.replyTo,
    subject: params.subject,
    text: params.text,
    html: params.html,
    ...(params.attachments && params.attachments.length > 0
      ? {
          attachments: params.attachments.map((att) => ({
            filename: att.filename,
            content: att.content,
            contentType: att.contentType,
          })),
        }
      : {}),
  });
}

export async function sendEnquiryEmail(data: EnquiryEmailInput): Promise<void> {
  const recipient = getEnquiryRecipient();

  const kindLabel =
    data.kind === 'product'
      ? 'Product Quote Request'
      : data.kind === 'quote'
      ? 'Request a Quote'
      : 'General Enquiry';

  const topic = data.productName || data.interest || kindLabel;
  const subject = stripHeaderControls(
    `[DICS Website Enquiry] ${topic} — ${data.fullName}`
  );
  const replyTo = stripHeaderControls(data.email);

  const rows: Array<[string, string]> = [
    ['Reference ID', data.id],
    ['Submitted At', data.createdAt],
    ['Enquiry Type', kindLabel],
    ['Full Name', data.fullName],
    ['Company', data.company || '—'],
    ['Business Email', data.email],
    ['Phone', data.phone],
    ['Requirement Category', data.interest || '—'],
    ['Product Name', data.productName || '—'],
    ['Product Slug', data.productSlug || '—'],
    ['Source Page', data.pageUrl || '/request-a-quote'],
    ['Message / Details', data.message],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;color:#1f2937;">
      <h2 style="color:#0b2545;border-bottom:2px solid #0077cc;padding-bottom:8px;">
        New Website Enquiry (${escapeHtml(kindLabel)})
      </h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;line-height:1.5;">
        ${renderHtmlRows(rows)}
      </table>
    </div>
  `;

  try {
    await sendMailMessage({
      to: recipient,
      replyTo,
      subject,
      text,
      html,
    });
  } catch (err) {
    if (err instanceof EmailConfigError) {
      throw err;
    }
    console.error('[mailer] Failed to send enquiry email:', err);
    throw new EmailDeliveryError(
      'Unable to deliver your enquiry email right now. Please try again or contact us directly.'
    );
  }
}

export async function sendCareerApplicationEmail(
  data: CareerEmailInput
): Promise<void> {
  const recipient = getCareersRecipient();

  const subject = stripHeaderControls(
    `[DICS Career Application] ${data.position} — ${data.fullName}`
  );
  const replyTo = stripHeaderControls(data.email);

  const attachmentNames =
    data.attachments.length > 0
      ? data.attachments.map((a) => a.filename).join(', ')
      : 'No file attached';

  const rows: Array<[string, string]> = [
    ['Application ID', data.id],
    ['Submitted At', data.createdAt],
    ['Position Applied For', data.position],
    ['Full Name', data.fullName],
    ['Email Address', data.email],
    ['Phone Number', data.phone],
    ['Years of Experience', String(data.experience)],
    ['Relevant Skills', data.skills],
    ['Cover Letter / Message', data.message || '—'],
    ['Attachments', attachmentNames],
    ['Recruitment Consent', 'Confirmed by candidate'],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;color:#1f2937;">
      <h2 style="color:#0b2545;border-bottom:2px solid #0077cc;padding-bottom:8px;">
        New Career Application — ${escapeHtml(data.position)}
      </h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;line-height:1.5;">
        ${renderHtmlRows(rows)}
      </table>
    </div>
  `;

  try {
    await sendMailMessage({
      to: recipient,
      replyTo,
      subject,
      text,
      html,
      attachments: data.attachments,
    });
  } catch (err) {
    if (err instanceof EmailConfigError) {
      throw err;
    }
    console.error('[mailer] Failed to send career application email:', err);
    throw new EmailDeliveryError(
      'Unable to deliver your career application email right now. Please try again or email hr@dicsglobal.com directly.'
    );
  }
}
