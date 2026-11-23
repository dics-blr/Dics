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
  const from = process.env.SMTP_FROM?.trim() || user;
  const isLocalHost = host === '127.0.0.1' || host === 'localhost';

  if (!host || (!isLocalHost && (!user || !pass))) {
    throw new EmailConfigError(
      'Email service is not configured on the server. Please set SMTP_USER and SMTP_PASS in environment variables.'
    );
  }

  return { host, port, secure, user, pass, from: from || 'no-reply@dicsglobal.com' };
}

export function isSmtpConfigured(): boolean {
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
    const { transporter } = createTransporter();
    await transporter.verify();
    return { ready: true };
  } catch (err) {
    if (err instanceof EmailConfigError) {
      return { ready: false, reason: 'SMTP credentials not configured' };
    }
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    if (code === 'EAUTH') {
      return {
        ready: false,
        reason: 'SMTP authentication failed (check SMTP_USER and App Password)',
      };
    }
    if (code === 'ETIMEDOUT' || code === 'ECONNREFUSED' || code === 'ENOTFOUND') {
      return {
        ready: false,
        reason: `Could not reach SMTP server (${code})`,
      };
    }
    return { ready: false, reason: 'SMTP verification failed' };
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

export async function sendEnquiryEmail(data: EnquiryEmailInput): Promise<void> {
  const recipient = getEnquiryRecipient();
  const { transporter, from } = createTransporter();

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
    await transporter.sendMail({
      from,
      to: recipient,
      replyTo,
      subject,
      text,
      html,
    });
  } catch (err) {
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
  const { transporter, from } = createTransporter();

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
    await transporter.sendMail({
      from,
      to: recipient,
      replyTo,
      subject,
      text,
      html,
      attachments: data.attachments.map((att) => ({
        filename: att.filename,
        content: att.content,
        contentType: att.contentType,
      })),
    });
  } catch (err) {
    console.error('[mailer] Failed to send career application email:', err);
    throw new EmailDeliveryError(
      'Unable to deliver your career application email right now. Please try again or email hr@dicsglobal.com directly.'
    );
  }
}
