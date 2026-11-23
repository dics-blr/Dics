import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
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
} from './server/mailer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIRS = [
  path.resolve(__dirname, 'data'),
  path.join(os.tmpdir(), 'dics-data'),
];
const memoryEnquiries: Record<string, unknown>[] = [];
const memoryApplications: Record<string, unknown>[] = [];

function appendRecord(
  fileName: string,
  record: Record<string, unknown>,
  memoryStore: Record<string, unknown>[]
): 'disk' | 'memory' {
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
      let existing: Record<string, unknown>[] = [];
      if (fs.existsSync(targetFile)) {
        const raw = fs.readFileSync(targetFile, 'utf8').trim();
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              existing = parsed as Record<string, unknown>[];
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
    if (!ALLOWED_RESUME_EXTS.has(ext) || !ALLOWED_RESUME_MIMES.has(mime)) {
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

function parseCareerMultipart(req: Request, res: Response, next: NextFunction) {
  if (!req.is('multipart/form-data')) {
    next();
    return;
  }
  careerUpload.array('resume', 3)(req, res, (err: unknown) => {
    if (err) {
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
    next();
  });
}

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

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }
    next(err);
  });

  let smtpCheck: { ready: boolean; reason?: string } | null = null;
  verifySmtpConnection()
    .then((result) => {
      smtpCheck = result;
      console.log('[mailer] Startup SMTP check:', result);
    })
    .catch(() => {
      smtpCheck = { ready: false, reason: 'SMTP verification failed' };
    });

  app.get('/api/health', async (_req, res) => {
    if ((!smtpCheck || !smtpCheck.ready) && isSmtpConfigured()) {
      smtpCheck = await verifySmtpConnection();
    }
    res.json({
      ok: true,
      smtpConfigured: isSmtpConfigured(),
      smtpReady: smtpCheck?.ready ?? false,
      ...(smtpCheck && !smtpCheck.ready && smtpCheck.reason
        ? { smtpReason: smtpCheck.reason }
        : {}),
    });
  });

  app.post('/api/enquiry', async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error:
          parsed.error.issues[0]?.message ??
          'Please check the form fields and try again.',
      });
      return;
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      res.json({ ok: true });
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
    res.json({ ok: true, emailed: true, id: record.id });
  });

  app.post('/api/careers/apply', parseCareerMultipart, async (req, res) => {
    const rawBody = (req.body ?? {}) as Record<string, unknown>;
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
      res.json({ ok: true, emailed: false });
      return;
    }

    const uploadedFiles =
      (req.files as Express.Multer.File[] | undefined) ?? [];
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
    res.json({ ok: true, emailed: true, id: record.id });
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({
      ok: false,
      emailed: false,
      error: 'API endpoint not found.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
