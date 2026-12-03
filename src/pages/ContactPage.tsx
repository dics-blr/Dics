import * as React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageBanner } from '../components/Blocks';
import { EnquiryForm } from '../components/EnquiryForm';
import { OFFICES, SITE } from '../data/site';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact us"
        eyebrow="Get in touch"
        crumbs={[{ label: 'Contact Us' }]}
        intro="Discuss your automation requirement, request product information or ask for service support."
      />

      <section className="container-site grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-card sm:p-6 md:p-8">
          <h2 className="text-2xl font-bold">Send us an enquiry</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Fields marked * are required.
          </p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>

        <div className="min-w-0 space-y-6">
          <div className="rounded-lg bg-navy-gradient p-6 text-navy-foreground sm:p-7">
            <h2 className="text-xl font-semibold text-navy-foreground">
              Head office — Bangalore
            </h2>
            <ul className="mt-5 grid gap-4 text-sm text-navy-muted">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-navy-foreground"
                  aria-hidden="true"
                />
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-navy-foreground"
                >
                  {SITE.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-navy-foreground"
                  aria-hidden="true"
                />
                <span>
                  {SITE.phones.map((p, i) => (
                    <React.Fragment key={p.href}>
                      {i > 0 && ', '}
                      <a href={p.href} className="hover:text-navy-foreground">
                        {p.label}
                      </a>
                    </React.Fragment>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-navy-foreground"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all hover:text-navy-foreground"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <iframe
            title="Map of DICS head office in Peenya, Bangalore"
            src="https://www.google.com/maps?q=Digital+Instruments+%26+Control+Systems+Peenya+Bengaluru&output=embed"
            loading="lazy"
            className="h-60 w-full rounded-lg border border-border sm:h-64"
          />
        </div>
      </section>

      <section className="bg-tech py-16">
        <div className="container-site">
          <h2 className="text-2xl font-bold">All our offices</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Head office and {OFFICES.length - 1} branches across India.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office, idx) => (
              <article
                key={office.city}
                className={`rounded-lg border bg-card p-6 ${
                  office.sansree
                    ? 'border-sansree/50 border-t-4 border-t-sansree'
                    : idx === 0
                    ? 'border-primary/50 border-t-4 border-t-primary'
                    : 'border-border'
                }`}
              >
                {idx === 0 && <p className="eyebrow mb-1">Head office</p>}
                <h3
                  className={`text-lg font-semibold ${
                    office.sansree ? 'text-sansree' : ''
                  }`}
                >
                  {office.city}
                </h3>
                {office.note && (
                  <p className="mt-0.5 text-xs text-muted-foreground">{office.note}</p>
                )}
                {office.address && (
                  <p className="mt-3 text-sm text-muted-foreground">
                    {office.address}
                  </p>
                )}
                {office.phone && (
                  <a
                    href={office.phoneHref}
                    className="mt-3 flex items-center gap-2 text-sm text-navy hover:text-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    <span>{office.phone}</span>
                  </a>
                )}
                {office.altPhone && (
                  <a
                    href={office.altPhoneHref}
                    className="mt-1 flex items-center gap-2 text-sm text-navy hover:text-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    <span>{office.altPhone}</span>
                  </a>
                )}
                <a
                  href={`mailto:${office.email}`}
                  className="mt-1 flex items-center gap-2 text-sm text-navy hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="break-all">{office.email}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
