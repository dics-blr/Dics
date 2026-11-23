import fs from 'fs';
import multer from 'multer';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import {
  EmailConfigError,
  EmailDeliveryError,
  isSmtpConfigured,
  sanitizeFilename,
  sendCareerApplicationEmail,
  sendEnquiryEmail,
  verifySmtpConnection,
} from './mailerCore.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIRS = [
  path.resolve(__dirname, '..', 'data'),
  path.join(os.tmpdir(), 'dics-data'),
];
const memoryEnquiries = [];
const memoryApplications = [];

function appendRecord(fileName, record, memoryStore) {
  for (const rawDir of DATA_DIRS) {
    try {
      const dir = path.resolve(rawDir);
      const targetFile = path.resolve(dir, fileName);
      if (!targetFile.startsWith(dir + path.sep)) {
        continue;
      }
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      let existing = [];
      if (fs.existsSync(targetFile)) {
        const raw = fs.readFileSync(targetFile, 'utf8').trim();
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              existing = parsed;
            }
          } catch {
            existing = [];
          }
        }
      }
      existing.push(record);
      fs.writeFileSync(targetFile, JSON.stringify(existing, null, 2), 'utf8');
      return 'disk';
    } catch {
      // Try next writable location
    }
  }
  memoryStore.push(record);
  if (memoryStore.length > 500) {
    memoryStore.shift();
  }
  return 'memory';
}

const ALLOWED_RESUME_EXTS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.txt',
  '.rtf',
  '.jpg',
  '.jpeg',
  '.png',
]);

const ALLOWED_RESUME_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'application/rtf',
  'text/rtf',
  'image/jpeg',
  'image/png',
  'application/octet-stream',
]);

const careerUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 3,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mime = (file.mimetype || '').toLowerCase();
    if (!ALLOWED_RESUME_EXTS.has(ext) || (mime && !ALLOWED_RESUME_MIMES.has(mime))) {
      cb(
        new Error(
          'Unsupported file type. Please attach PDF, DOC, DOCX, TXT, RTF, JPG, or PNG files.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

const enquirySchema = z.object({
  kind: z.enum(['general', 'quote', 'product']),
  fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
  company: z.string().trim().max(160).optional().default(''),
  email: z.string().trim().email('Please enter a valid email address').max(200),
  phone: z
    .string()
    .trim()
    .min(6, 'Please enter a phone number')
    .max(30)
    .regex(/^[+0-9()\-\s]+$/, 'Use digits, spaces, + or - only'),
  interest: z.string().trim().max(160).optional().default(''),
  productSlug: z.string().trim().max(300).optional().default(''),
  productName: z.string().trim().max(300).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Please describe your requirement (at least 10 characters)')
    .max(3000),
  pageUrl: z.string().trim().max(500).optional().default(''),
  website: z.string().max(200).optional().default(''),
  startedAt: z.number().optional(),
});

const careerSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name.').max(120),
  email: z.string().trim().email('Enter a valid email address.').max(200),
  phone: z
    .string()
    .trim()
    .min(6, 'Enter your phone number.')
    .max(30)
    .regex(/^[+0-9()\-\s]+$/, 'Use digits, spaces, +, parentheses or - only.'),
  position: z.string().trim().min(2, 'Choose or enter a position.').max(200),
  experience: z
    .number()
    .min(0, 'Experience cannot be negative.')
    .max(60, 'Enter experience between 0 and 60 years.'),
  skills: z.string().trim().min(2, 'Enter your relevant skills.').max(1000),
  message: z.string().trim().max(2000).optional().default(''),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(''),
  startedAt: z.number().optional(),
});

let cachedSmtpCheck = null;

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const txt = req.body.toString('utf8').trim();
      return txt ? JSON.parse(txt) : {};
    }
    return req.body;
  }

  return await new Promise((resolve, reject) => {
    let raw = '';
    let bytes = 0;
    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > 1024 * 1024) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new SyntaxError('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function runCareerUpload(req, res) {
  return new Promise((resolve, reject) => {
    const contentType = String(req.headers?.['content-type'] ?? '').toLowerCase();
    if (!contentType.includes('multipart/form-data')) {
      resolve();
      return;
    }
    careerUpload.array('resume', 3)(req, res, (err) => {
      if (err) {
        reject(err);
        return;
      }
      resolve();
    });
  });
}

export async function handleHealth(req, res) {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  if ((!cachedSmtpCheck || !cachedSmtpCheck.ready) && isSmtpConfigured()) {
    cachedSmtpCheck = await verifySmtpConnection();
  }
  res.status(200).json({
    ok: true,
    smtpConfigured: isSmtpConfigured(),
    smtpReady: cachedSmtpCheck?.ready ?? false,
    ...(cachedSmtpCheck && !cachedSmtpCheck.ready && cachedSmtpCheck.reason
      ? { smtpReason: cachedSmtpCheck.reason }
      : {}),
  });
}

export async function handleEnquiry(req, res) {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ ok: false, emailed: false, error: 'Method not allowed' });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      res.status(413).json({ ok: false, emailed: false, error: 'Request payload is too large.' });
      return;
    }
    res.status(400).json({ ok: false, emailed: false, error: 'Invalid request payload.' });
    return;
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      emailed: false,
      error:
        parsed.error.issues[0]?.message ??
        'Please check the form fields and try again.',
    });
    return;
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    res.status(200).json({ ok: true, emailed: false });
    return;
  }

  const record = {
    id: `ENQ-${Date.now()}`,
    createdAt: new Date().toISOString(),
    kind: data.kind,
    fullName: data.fullName,
    company: data.company,
    email: data.email,
    phone: data.phone,
    interest: data.interest,
    productSlug: data.productSlug,
    productName: data.productName,
    message: data.message,
    pageUrl: data.pageUrl,
  };

  try {
    await sendEnquiryEmail(record);
  } catch (err) {
    if (err instanceof EmailConfigError || err instanceof EmailDeliveryError) {
      res.status(500).json({ ok: false, emailed: false, error: err.message });
      return;
    }
    res.status(500).json({
      ok: false,
      emailed: false,
      error:
        'Unable to deliver your enquiry email right now. Please try again or contact us directly.',
    });
    return;
  }

  appendRecord('enquiries.json', record, memoryEnquiries);
  res.status(200).json({ ok: true, emailed: true, id: record.id });
}

export async function handleCareerApply(req, res) {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ ok: false, emailed: false, error: 'Method not allowed' });
    return;
  }

  const contentType = String(req.headers?.['content-type'] ?? '').toLowerCase();
  if (contentType.includes('multipart/form-data')) {
    try {
      await runCareerUpload(req, res);
    } catch (err) {
      if (err instanceof multer.MulterError) {
        const message =
          err.code === 'LIMIT_FILE_SIZE'
            ? 'Each attachment must be 5 MB or smaller.'
            : err.code === 'LIMIT_FILE_COUNT'
            ? 'You can attach up to 3 files.'
            : 'Invalid file upload.';
        res.status(400).json({ ok: false, emailed: false, error: message });
        return;
      }
      const message =
        err instanceof Error ? err.message : 'Unsupported attachment.';
      res.status(400).json({ ok: false, emailed: false, error: message });
      return;
    }
  } else if (req.body === undefined) {
    try {
      req.body = await readJsonBody(req);
    } catch {
      res.status(400).json({ ok: false, emailed: false, error: 'Invalid request payload.' });
      return;
    }
  }

  const rawBody = req.body ?? {};
  const normalizedExperience =
    rawBody.experience === '' || rawBody.experience === undefined
      ? -1
      : Number(rawBody.experience);
  const normalizedConsent =
    rawBody.consent === true || rawBody.consent === 'true';
  const normalizedStartedAt =
    rawBody.startedAt !== undefined && rawBody.startedAt !== ''
      ? Number(rawBody.startedAt)
      : undefined;

  const parsed = careerSchema.safeParse({
    ...rawBody,
    experience: Number.isFinite(normalizedExperience)
      ? normalizedExperience
      : -1,
    consent: normalizedConsent,
    startedAt:
      normalizedStartedAt !== undefined && Number.isFinite(normalizedStartedAt)
        ? normalizedStartedAt
        : undefined,
  });

  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      emailed: false,
      error:
        parsed.error.issues[0]?.message ??
        'Please check your application details.',
    });
    return;
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    res.status(200).json({ ok: true, emailed: false });
    return;
  }

  const uploadedFiles = Array.isArray(req.files) ? req.files : [];
  const attachments = uploadedFiles.map((file) => ({
    filename: sanitizeFilename(file.originalname),
    content: file.buffer,
    contentType: file.mimetype || 'application/octet-stream',
  }));

  const record = {
    id: `APP-${Date.now()}`,
    createdAt: new Date().toISOString(),
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    position: data.position,
    experience: data.experience,
    skills: data.skills,
    message: data.message,
    attachmentNames: attachments.map((a) => a.filename),
  };

  try {
    await sendCareerApplicationEmail({
      ...record,
      attachments,
    });
  } catch (err) {
    if (err instanceof EmailConfigError || err instanceof EmailDeliveryError) {
      res.status(500).json({ ok: false, emailed: false, error: err.message });
      return;
    }
    res.status(500).json({
      ok: false,
      emailed: false,
      error:
        'Unable to deliver your career application email right now. Please try again or email hr@dicsglobal.com directly.',
    });
    return;
  }

  appendRecord('applications.json', record, memoryApplications);
  res.status(200).json({ ok: true, emailed: true, id: record.id });
}
