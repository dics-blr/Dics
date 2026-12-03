import * as React from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  MonitorSmartphone,
  Paperclip,
  Wrench,
  X,
} from 'lucide-react';
import { Breadcrumbs, SectionHeader } from '../components/Blocks';
import { Button } from '../components/ui/Button';
import {
  Checkbox,
  Input,
  Label,
  Textarea,
} from '../components/ui/FormPrimitives';
import { JOBS, type JobOpening, SITE, SITE_MEDIA } from '../data/site';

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
  experience: z.coerce
    .number()
    .min(0, 'Experience cannot be negative.')
    .max(60, 'Enter experience between 0 and 60 years.'),
  skills: z.string().trim().min(2, 'Enter your relevant skills.').max(1000),
  message: z.string().trim().max(2000),
  consent: z.literal(true, {
    message: 'Please consent to processing your application.',
  }),
});

function buildMailtoHref(
  recipient: string,
  data: z.infer<typeof careerSchema>
): string {
  const body = [
    `Full name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Position: ${data.position}`,
    `Years of experience: ${data.experience}`,
    `Relevant skills: ${data.skills}`,
    '',
    data.message,
    '',
    'I consent to DICS processing these details and my résumé for recruitment.',
    '',
    'Résumé: attach before sending.',
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(
    `Career Application — ${data.position}`
  )}&body=${encodeURIComponent(body)}`;
}

function JobCard({
  job,
  onApply,
}: {
  job: JobOpening;
  onApply: () => void;
}) {
  return (
    <article className="mt-8 rounded-lg border border-border bg-card p-5 shadow-card sm:p-6 md:p-9">
      <p className="eyebrow">{job.department}</p>
      <h3 className="mt-4 max-w-3xl text-xl font-bold leading-snug tracking-normal sm:text-2xl">
        {job.title}
      </h3>
      <p className="mt-4 max-w-3xl text-muted-foreground">{job.description}</p>

      <dl className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <dt className="flex items-center gap-2 font-semibold">
            <BriefcaseBusiness
              className="h-4 w-4 text-primary"
              aria-hidden="true"
            />
            Experience
          </dt>
          <dd className="mt-2 text-sm text-muted-foreground">
            {job.experience}
          </dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 font-semibold">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Job locations
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {job.location}
          </dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 font-semibold">
            <GraduationCap
              className="h-4 w-4 text-primary"
              aria-hidden="true"
            />
            Education
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {job.education}
          </dd>
        </div>
        {job.employmentType && (
          <div>
            <dt className="font-semibold">Employment type</dt>
            <dd className="mt-2 text-sm text-muted-foreground">
              {job.employmentType}
            </dd>
          </div>
        )}
        {job.positions && (
          <div>
            <dt className="font-semibold">Positions</dt>
            <dd className="mt-2 text-sm text-muted-foreground">
              {job.positions}
            </dd>
          </div>
        )}
      </dl>

      {job.sections?.length ? (
        <details className="group mt-6 border-t border-border pt-5">
          <summary className="cursor-pointer font-semibold text-primary">
            View full job details
          </summary>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {job.sections.map((section) => (
              <div key={section.heading}>
                <h4 className="font-semibold">{section.heading}</h4>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      ) : null}

      {job.notes?.map((note) => (
        <p key={note} className="mt-4 text-sm font-medium text-navy">
          {note}
        </p>
      ))}

      <Button size="lg" className="mt-8" onClick={onApply}>
        Apply Now <ArrowRight aria-hidden="true" />
      </Button>
    </article>
  );
}

const MAX_ATTACHMENTS = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_ATTACHMENT_EXTS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.txt',
  '.rtf',
  '.jpg',
  '.jpeg',
  '.png',
]);

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function CareersForm({ position }: { position: string }) {
  const [consent, setConsent] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [mailtoHref, setMailtoHref] = React.useState('');
  const [attachments, setAttachments] = React.useState<File[]>([]);
  const [referenceId, setReferenceId] = React.useState('');
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const startedAtRef = React.useRef(Date.now());
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'done'>(
    'idle'
  );
  const [serverError, setServerError] = React.useState('');

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    if (picked.length === 0) return;

    const merged = [...attachments, ...picked];
    if (merged.length > MAX_ATTACHMENTS) {
      setErrors((prev) => ({
        ...prev,
        resume: `You can attach up to ${MAX_ATTACHMENTS} files.`,
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    for (const file of picked) {
      const dotIdx = file.name.lastIndexOf('.');
      const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : '';
      if (!ALLOWED_ATTACHMENT_EXTS.has(ext)) {
        setErrors((prev) => ({
          ...prev,
          resume:
            'Unsupported file type. Please attach PDF, DOC, DOCX, TXT, RTF, JPG, or PNG files.',
        }));
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setErrors((prev) => ({
          ...prev,
          resume: `"${file.name}" exceeds the 5 MB limit.`,
        }));
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
    setAttachments(merged);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function removeAttachment(idx: number) {
    setAttachments((prev) => prev.filter((_, i) => i !== idx));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData);
    const parsed = careerSchema.safeParse({
      ...raw,
      consent,
      experience: raw.experience === '' ? -1 : raw.experience,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        nextErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(nextErrors);
      setMailtoHref('');
      return;
    }

    setErrors({});
    setServerError('');
    setMailtoHref(buildMailtoHref(SITE.hrEmail, parsed.data));
    setStatus('sending');

    const submitBody = new FormData();
    submitBody.set('fullName', parsed.data.fullName);
    submitBody.set('email', parsed.data.email);
    submitBody.set('phone', parsed.data.phone);
    submitBody.set('position', parsed.data.position);
    submitBody.set('experience', String(parsed.data.experience));
    submitBody.set('skills', parsed.data.skills);
    submitBody.set('message', parsed.data.message);
    submitBody.set('consent', 'true');
    submitBody.set('website', String(raw.website ?? ''));
    submitBody.set('startedAt', String(startedAtRef.current));
    for (const file of attachments) {
      submitBody.append('resume', file, file.name);
    }

    try {
      let res: Response | null = null;
      let json: {
        ok?: boolean;
        emailed?: boolean;
        id?: string;
        error?: string;
      } | null = null;
      const retryDelaysMs = [1200, 1800, 2500];

      for (let attempt = 0; attempt <= retryDelaysMs.length; attempt++) {
        try {
          res = await fetch('/api/careers/apply', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { Accept: 'application/json' },
            body: submitBody,
          });
          if (
            res.status >= 502 &&
            res.status <= 504 &&
            attempt < retryDelaysMs.length
          ) {
            await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
            continue;
          }
          const text = await res.text();
          json = null;
          if (text) {
            try {
              const parsedJson: unknown = JSON.parse(text);
              if (parsedJson && typeof parsedJson === 'object') {
                json = parsedJson as {
                  ok?: boolean;
                  emailed?: boolean;
                  id?: string;
                  error?: string;
                };
              }
            } catch {
              json = null;
            }
          }
          const isWarmupHtml =
            !json &&
            res.ok &&
            (text.includes('Starting Server') ||
              (res.headers.get('content-type') ?? '').includes('text/html'));
          if (isWarmupHtml && attempt < retryDelaysMs.length) {
            await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
            continue;
          }
          break;
        } catch (err) {
          if (attempt < retryDelaysMs.length) {
            await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
            continue;
          }
          throw err;
        }
      }

      if (res && res.status === 413) {
        setServerError(
          `Your attached files exceed the 4 MB upload limit. Please attach a smaller PDF or send your résumé directly to ${SITE.hrEmail}.`
        );
        setStatus('idle');
        return;
      }

      if (!res || !res.ok || !json?.ok || json?.emailed !== true) {
        setServerError(
          json?.error ??
            `We couldn't deliver your application email automatically right now. Please try again, or send your details and résumé directly to ${SITE.hrEmail}.`
        );
        setStatus('idle');
        return;
      }
      setReferenceId(json.id ?? '');
      setStatus('done');
    } catch {
      setServerError(
        `We couldn't deliver your application email automatically right now. Please try again, or send your details and résumé directly to ${SITE.hrEmail}.`
      );
      setStatus('idle');
    }
  }

  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const renderInput = (
    name: string,
    label: string,
    type = 'text',
    maxLength = 200
  ) => (
    <div>
      <Label htmlFor={name}>
        {label}{' '}
        <span aria-hidden="true" className="text-primary">
          *
        </span>
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        maxLength={maxLength}
        required
        className="mt-2"
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        autoComplete={
          name === 'fullName'
            ? 'name'
            : name === 'phone'
            ? 'tel'
            : name === 'email'
            ? 'email'
            : undefined
        }
      />
      {fieldError(name)}
    </div>
  );

  if (status === 'done') {
    return (
      <div role="status" className="mt-8 border-l-2 border-success bg-tech p-6">
        <CheckCircle2 className="h-7 w-7 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-xl">
          Your application has been sent
        </h3>
        {referenceId && (
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            Reference: {referenceId}
          </p>
        )}
        <p className="mt-3 text-sm text-muted-foreground">
          Your candidate details
          {attachments.length > 0
            ? ` and ${attachments.length} attached file${
                attachments.length > 1 ? 's' : ''
              }`
            : ''}{' '}
          have been delivered to our HR team at {SITE.hrEmail}.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mt-8"
      aria-label="Careers application"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {renderInput('fullName', 'Full name', 'text', 120)}
        {renderInput('email', 'Email address', 'email')}
        {renderInput('phone', 'Phone number', 'tel', 30)}

        <div>
          <Label htmlFor="experience">
            Years of experience{' '}
            <span aria-hidden="true" className="text-primary">
              *
            </span>
          </Label>
          <Input
            id="experience"
            name="experience"
            type="number"
            min={0}
            max={60}
            step={0.5}
            required
            className="mt-2"
            aria-invalid={Boolean(errors.experience)}
            aria-describedby={
              errors.experience ? 'experience-error' : undefined
            }
          />
          {fieldError('experience')}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="position">
            Position applied for{' '}
            <span aria-hidden="true" className="text-primary">
              *
            </span>
          </Label>
          <Input
            key={position}
            id="position"
            name="position"
            defaultValue={position}
            maxLength={200}
            required
            className="mt-2"
            aria-invalid={Boolean(errors.position)}
            aria-describedby={errors.position ? 'position-error' : undefined}
          />
          {fieldError('position')}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="skills">
            Relevant skills{' '}
            <span aria-hidden="true" className="text-primary">
              *
            </span>
          </Label>
          <Textarea
            id="skills"
            name="skills"
            maxLength={1000}
            required
            placeholder="PLC programming, HMI development, commissioning…"
            className="mt-2"
            aria-invalid={Boolean(errors.skills)}
            aria-describedby={errors.skills ? 'skills-error' : undefined}
          />
          {fieldError('skills')}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="message">
            Cover letter or message{' '}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
          <Textarea
            id="message"
            name="message"
            maxLength={2000}
            rows={4}
            className="mt-2"
          />
        </div>
      </div>

      <div className="mt-6">
        <Label htmlFor="resume">
          Résumé / attachments{' '}
          <span className="font-normal text-muted-foreground">
            (PDF, DOC, DOCX, TXT, RTF, JPG, PNG · up to 3 files, max 5 MB each)
          </span>
        </Label>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Input
            ref={fileInputRef}
            id="resume"
            name="resume"
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt,.rtf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={errors.resume ? 'resume-error' : undefined}
            className="h-auto w-full max-w-full cursor-pointer py-2 file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-primary hover:file:bg-primary/20"
          />
        </div>
        {attachments.length > 0 && (
          <ul className="mt-3 space-y-2">
            {attachments.map((file, idx) => (
              <li
                key={`${file.name}-${file.size}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-md border border-border bg-tech px-3 py-2 text-sm"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Paperclip
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-navy">
                    {file.name}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    ({formatFileSize(file.size)})
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeAttachment(idx)}
                  aria-label={`Remove ${file.name}`}
                  className="rounded p-1 text-muted-foreground hover:bg-card hover:text-destructive"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {fieldError('resume')}
      </div>

      <div className="mt-6 flex items-start gap-3">
        <Checkbox
          id="consent"
          checked={consent}
          onCheckedChange={(checked) => {
            setConsent(checked === true);
            setMailtoHref('');
          }}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? 'consent-error' : undefined}
        />
        <Label htmlFor="consent" className="text-sm font-normal leading-relaxed">
          I consent to DICS processing my details and résumé for recruitment.{' '}
          <Link to="/privacy-policy" className="text-primary underline">
            Privacy Policy
          </Link>
        </Label>
      </div>
      {fieldError('consent')}

      <div hidden aria-hidden="true">
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          <p>{serverError}</p>
          {mailtoHref && (
            <Button asChild size="sm" variant="outline" className="mt-3">
              <a href={mailtoHref}>
                <Mail className="h-4 w-4" aria-hidden="true" /> Email details
                and résumé
              </a>
            </Button>
          )}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === 'sending'}
        className="mt-6"
      >
        {status === 'sending' ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <Mail aria-hidden="true" />
        )}{' '}
        {status === 'sending' ? 'Submitting…' : 'Submit application'}
      </Button>

      <p className="mt-4 text-sm text-muted-foreground">
        Prefer to email directly? Send your details and résumé to{' '}
        <a
          href={`mailto:${SITE.hrEmail}?subject=Career%20Application`}
          className="break-all font-medium text-primary underline"
        >
          {SITE.hrEmail}
        </a>
        .
      </p>
    </form>
  );
}

export default function CareersPage() {
  const [selectedPosition, setSelectedPosition] = React.useState('');

  const handleApply = (title: string) => {
    setSelectedPosition(title);
    document.getElementById('application')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
    window.setTimeout(
      () => document.getElementById('fullName')?.focus({ preventScroll: true }),
      300
    );
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img
          src={SITE_MEDIA.controlPanel}
          alt="Engineer working on a PLC control cabinet with a laptop"
          width={1376}
          height={1024}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
        <div
          className="bg-hero-overlay absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div className="container-site py-10 md:py-14">
          <Breadcrumbs crumbs={[{ label: 'Careers' }]} />
          <p className="mt-8 font-mono text-xs text-brand">
            Careers · Digital Instruments &amp; Control Systems
          </p>
          <h1 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-normal text-navy-foreground sm:text-4xl md:text-5xl">
            Build Your Future with DICS
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-muted">
            Be part of a team working with industrial automation, control
            systems and engineering technologies that power modern industries.
          </p>
          <Button asChild variant="hero" size="lg" className="mt-7">
            <a href="#openings">
              View openings <ArrowDown aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>

      <section className="container-site py-14 md:py-16">
        <SectionHeader
          eyebrow="Why work with us"
          title="Practical engineering. Shared expertise."
          intro="Contribute to industrial automation projects, collaborate on engineering challenges and build your knowledge of control technologies."
        />
        <div className="mt-9 grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Cpu,
              title: 'Learn through real applications',
              text: 'Explore how controllers, sensors and software work together in industrial systems.',
            },
            {
              icon: MonitorSmartphone,
              title: 'Collaborate on solutions',
              text: 'Bring your technical perspective to programming, application design and troubleshooting.',
            },
            {
              icon: Wrench,
              title: 'Contribute to industry',
              text: 'Apply your skills to the engineering and support needs of machines and production processes.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-border pt-6">
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg tracking-normal">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-tech py-12">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <SectionHeader
            eyebrow="Our work"
            title="Connected controls. Real-world applications."
          />
          <div>
            <p className="leading-relaxed text-muted-foreground">
              DICS works across PLC programming, HMI and SCADA applications,
              industrial controls, instrumentation and system integration.
              Engineering work includes application development, commissioning
              and technical troubleshooting.
            </p>
            <ul className="mt-5 grid gap-3 text-sm font-semibold text-navy sm:grid-cols-2">
              {[
                'PLC programming',
                'HMI & SCADA',
                'Industrial controls',
                'Instrumentation',
                'Motion & drives',
                'Automation engineering',
              ].map((area) => (
                <li key={area} className="border-l-2 border-primary pl-3">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="openings" className="container-site scroll-mt-28 py-12 sm:py-14 md:scroll-mt-44 md:py-16">
        <SectionHeader
          eyebrow="Current openings"
          title="Find your next role at DICS"
        />
        {JOBS.length ? (
          JOBS.map((job) => (
            <JobCard
              key={job.title}
              job={job}
              onApply={() => handleApply(job.title)}
            />
          ))
        ) : (
          <p className="mt-8 text-muted-foreground">
            No current openings are listed. You are welcome to submit your CV
            for future opportunities.
          </p>
        )}
      </section>

      <section className="bg-tech py-14">
        <div className="container-site">
          <SectionHeader
            eyebrow="How to apply"
            title="Share your experience with us"
          />
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              {
                title: 'Choose your role',
                text: 'Review the role, locations and qualifications, or express interest in future opportunities.',
              },
              {
                title: 'Submit your details',
                text: 'Include your contact details, years of experience and relevant technical skills.',
              },
              {
                title: 'Attach your résumé',
                text: 'Upload your résumé in the form below or email it directly to hr@dicsglobal.com.',
              },
            ].map((step, idx) => (
              <li key={step.title}>
                <span className="font-mono text-sm text-primary">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg tracking-normal">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="application"
        className="container-site scroll-mt-28 py-12 sm:py-14 md:scroll-mt-44 md:py-16"
      >
        <div className="max-w-3xl">
          <SectionHeader
            eyebrow="Careers enquiry"
            title="Your next chapter starts here"
            intro="Apply for a listed role or send your résumé for future opportunities."
          />
          <CareersForm position={selectedPosition} />
        </div>
      </section>
    </>
  );
}
