import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'applications.json');

function ensureDataFile(filePath: string) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf8');
  }
}

function appendRecord(filePath: string, record: Record<string, unknown>) {
  ensureDataFile(filePath);
  const existing = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Record<string, unknown>[];
  existing.push(record);
  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf8');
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
  message: z.string().trim().min(10, 'Please describe your requirement (at least 10 characters)').max(3000),
  pageUrl: z.string().trim().max(500).optional().default(''),
  website: z.string().max(0).optional().default(''),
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
  experience: z.number().min(0, 'Experience cannot be negative.').max(60, 'Enter experience between 0 and 60 years.'),
  skills: z.string().trim().min(2, 'Enter your relevant skills.').max(1000),
  message: z.string().trim().max(2000).optional().default(''),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(''),
  startedAt: z.number().optional(),
});

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/enquiry', (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Please check the form fields and try again.',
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
      appendRecord(ENQUIRIES_FILE, record);
      res.json({ ok: true, id: record.id });
    } catch {
      res.status(500).json({
        ok: false,
        error: "We couldn't save your enquiry right now. Please call or email us instead.",
      });
    }
  });

  app.post('/api/careers/apply', (req, res) => {
    const parsed = careerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Please check your application details.',
      });
      return;
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      res.json({ ok: true, emailed: false });
      return;
    }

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
    };

    try {
      appendRecord(APPLICATIONS_FILE, record);
      res.json({ ok: true, emailed: false, id: record.id });
    } catch {
      res.status(500).json({
        ok: false,
        error: "We couldn't save your application. Please try again or email us directly.",
      });
    }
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
