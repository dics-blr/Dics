import * as React from 'react';
import { z } from 'zod';
import { CheckCircle2, Loader2, Mail, MessageSquare } from 'lucide-react';
import { Button } from './ui/Button';
import { Input, Label, Textarea } from './ui/FormPrimitives';
import { SITE } from '../data/site';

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
  startedAt: z.number(),
});

type EnquiryPayload = z.infer<typeof enquirySchema>;

const INTEREST_OPTIONS = [
  'PLC / HMI / Factory Automation',
  'VFD / AC Drives / Servo Drives',
  'Control Panels / MCC',
  'Sensors / Temperature Controllers',
  'Temperature Measurement & Control',
  'Robotics / System Integration',
  'Industrial Products / Spare Parts',
  'Service / Repair / Technical Support',
  'Other',
];

const ENQUIRY_EMAIL = 'dicsblr@gmail.com';

function buildEnquirySummary(data: EnquiryPayload): string {
  const lines = [
    `Full name: ${data.fullName}`,
    data.company ? `Company: ${data.company}` : '',
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    data.interest ? `Requirement: ${data.interest}` : '',
    data.productName ? `Product: ${data.productName}` : '',
    '',
    'Details:',
    data.message,
  ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));
  return lines.join('\n');
}

function buildEnquiryMailto(data: EnquiryPayload): string {
  const subjectPrefix =
    data.kind === 'general' ? 'Enquiry' : 'Quote Request';
  const subject = data.productName
    ? `${subjectPrefix} — ${data.productName}`
    : data.interest
    ? `${subjectPrefix} — ${data.interest}`
    : `${subjectPrefix} — ${data.fullName}`;
  return `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(buildEnquirySummary(data))}`;
}

function buildEnquiryWhatsApp(data: EnquiryPayload): string {
  const text = `Hi DICS Global, here is my enquiry:\n\n${buildEnquirySummary(
    data
  )}`;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

interface ApiSubmissionResponse {
  ok?: boolean;
  emailed?: boolean;
  id?: string;
  error?: string;
}

function parseJsonSafely(raw: string): ApiSubmissionResponse | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as ApiSubmissionResponse)
      : null;
  } catch {
    return null;
  }
}

async function postEnquiryWithRetry(payload: EnquiryPayload) {
  let lastResponse: Response | null = null;
  const retryDelaysMs = [1200, 1800, 2500];

  for (let attempt = 0; attempt <= retryDelaysMs.length; attempt++) {
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      lastResponse = res;

      const isTransientStatus = res.status >= 502 && res.status <= 504;
      if (isTransientStatus && attempt < retryDelaysMs.length) {
        await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
        continue;
      }

      const raw = await res.text();
      const json = parseJsonSafely(raw);
      const isWarmupHtml =
        !json &&
        res.ok &&
        (raw.includes('Starting Server') ||
          (res.headers.get('content-type') ?? '').includes('text/html'));

      if (isWarmupHtml && attempt < retryDelaysMs.length) {
        await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
        continue;
      }

      return { res, json };
    } catch {
      if (attempt < retryDelaysMs.length) {
        await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
        continue;
      }
      throw new Error('Network error');
    }
  }
  return { res: lastResponse, json: null };
}

export function EnquiryForm({
  kind = 'general',
  productSlug,
  productName,
  compact,
}: {
  kind?: 'general' | 'quote' | 'product';
  productSlug?: string;
  productName?: string;
  compact?: boolean;
}) {
  const startedAtRef = React.useRef(Date.now());
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<
    'idle' | 'sending' | 'done' | 'error'
  >('idle');
  const [serverError, setServerError] = React.useState('');
  const [referenceId, setReferenceId] = React.useState('');
  const [lastSubmitted, setLastSubmitted] =
    React.useState<EnquiryPayload | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      kind,
      fullName: String(formData.get('fullName') ?? ''),
      company: String(formData.get('company') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      interest: String(formData.get('interest') ?? ''),
      message: String(formData.get('message') ?? ''),
      website: String(formData.get('website') ?? ''),
      productSlug: productSlug ?? '',
      productName: productName ?? '',
      pageUrl: typeof window !== 'undefined' ? window.location.pathname : '',
      startedAt: startedAtRef.current,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setServerError('');
    setLastSubmitted(parsed.data);
    setStatus('sending');

    try {
      const { res, json } = await postEnquiryWithRetry(parsed.data);
      if (res && res.ok && json?.ok && json?.emailed === true) {
        setReferenceId(json.id ?? '');
        setStatus('done');
      } else if (json?.error) {
        setServerError(json.error);
        setStatus('error');
      } else {
        setServerError(
          `We couldn't deliver your enquiry automatically right now. Please try again, or send your details directly to ${ENQUIRY_EMAIL}.`
        );
        setStatus('error');
      }
    } catch {
      setServerError(
        `We couldn't deliver your enquiry automatically right now. Please try again, or send your details directly to ${ENQUIRY_EMAIL}.`
      );
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div
        role="status"
        className="rounded-lg border border-success/30 bg-card p-8 text-center shadow-card"
      >
        <CheckCircle2
          className="mx-auto h-10 w-10 text-success"
          aria-hidden="true"
        />
        <h3 className="mt-4 text-xl font-semibold">
          Thank you — your enquiry has been received
        </h3>
        {referenceId && (
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            Reference: {referenceId}
          </p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          Our team will contact you. For urgent requirements call{' '}
          <a
            className="font-medium text-primary hover:underline"
            href={SITE.phones[0].href}
          >
            {SITE.phones[0].label}
          </a>
          .
        </p>
      </div>
    );
  }

  const ariaProps = (field: string) =>
    errors[field]
      ? { 'aria-invalid': true, 'aria-describedby': `${field}-err` }
      : {};

  const errorText = (field: string) =>
    errors[field] ? (
      <p id={`${field}-err`} className="mt-1 text-xs text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-4">
      {productName && (
        <div className="rounded-md border border-border bg-tech px-4 py-3 text-sm">
          <span className="text-muted-foreground">Enquiry for:</span>{' '}
          <span className="font-semibold text-navy">{productName}</span>
        </div>
      )}

      <div className={compact ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <div>
          <Label htmlFor="fullName">Full name *</Label>
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            className="mt-1.5"
            {...ariaProps('fullName')}
          />
          {errorText('fullName')}
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="email">Business email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="mt-1.5"
            {...ariaProps('email')}
          />
          {errorText('email')}
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5"
            {...ariaProps('phone')}
          />
          {errorText('phone')}
        </div>
      </div>

      {!productName && (
        <div>
          <Label htmlFor="interest">Product / service requirement</Label>
          <select
            id="interest"
            name="interest"
            defaultValue=""
            className="mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Select your requirement</option>
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <Label htmlFor="message">
          {kind === 'quote' || productName
            ? 'Quantity, application and details *'
            : 'Project details *'}
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={compact ? 4 : 5}
          className="mt-1.5"
          {...ariaProps('message')}
        />
        {errorText('message')}
      </div>

      <div hidden aria-hidden="true">
        <label htmlFor="hp-website">Website</label>
        <input
          id="hp-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          <p>{serverError}</p>
          {lastSubmitted && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline">
                <a href={buildEnquiryMailto(lastSubmitted)}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email {ENQUIRY_EMAIL}
                </a>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a
                  href={buildEnquiryWhatsApp(lastSubmitted)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>
              </Button>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={status === 'sending'}>
          {status === 'sending' && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          {kind === 'general' ? 'Send enquiry' : 'Request a quote'}
        </Button>
        <p className="text-xs text-muted-foreground">
          We use your details only to respond to this enquiry.
        </p>
      </div>
    </form>
  );
}
