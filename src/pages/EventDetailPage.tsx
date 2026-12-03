import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ContactCta, PageBanner } from '../components/Blocks';
import { Button } from '../components/ui/Button';
import { EVENTS, getEventBySlug } from '../data/site';

export default function EventDetailPage() {
  const { slug = '' } = useParams();
  const event = getEventBySlug(slug);

  if (!event) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="text-3xl font-bold">Event not found</h1>
        <p className="mt-3 text-muted-foreground">
          The event article you requested could not be found.
        </p>
        <Button asChild className="mt-6">
          <Link to="/events">Back to News &amp; Events</Link>
        </Button>
      </div>
    );
  }

  const otherEvents = EVENTS.filter((e) => e.slug !== event.slug);

  return (
    <>
      <PageBanner
        title={event.title}
        eyebrow={event.eyebrow}
        crumbs={[{ label: 'Events', to: '/events' }, { label: event.title }]}
        intro={event.tagline}
      />

      <section className="container-site grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-20">
        <div>
          <p className="eyebrow">{event.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {event.tagline}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            {event.intro.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          {event.callout && (
            <div className="mt-8 rounded-lg border-l-4 border-primary bg-tech p-6">
              {event.callout.lines.map((line) => (
                <p
                  key={line}
                  className="text-lg font-bold text-navy md:text-xl"
                >
                  {line}
                </p>
              ))}
              {event.callout.signature && (
                <p className="mt-3 font-mono text-xs tracking-[0.02em] text-primary">
                  {event.callout.signature}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-lift">
          <img
            src={event.cover}
            alt={event.title}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {event.stats && (
        <section className="bg-navy-gradient text-navy-foreground">
          <div className="container-site grid gap-6 py-12 sm:grid-cols-3">
            {event.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-navy-foreground md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm tracking-normal text-navy-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-tech py-16 lg:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-bold md:text-4xl">
            {event.featuresTitle}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {event.features.map((feat) => (
              <article
                key={feat.title}
                className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card"
              >
                {feat.image ? (
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-6">
                    <CheckCircle2
                      className="h-8 w-8 text-primary"
                      aria-hidden="true"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feat.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-20">
        <div
          className={`grid gap-4 ${
            event.gallery.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
          }`}
        >
          {event.gallery.map((photo, idx) => (
            <div
              key={photo}
              className="aspect-[4/3] overflow-hidden rounded-lg border border-border bg-tech"
            >
              <img
                src={photo}
                alt={`${event.title} photo ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>

        {event.listTitle && (
          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                {event.listTitle}
              </h2>
              {event.listIntro && (
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {event.listIntro}
                </p>
              )}
              {event.list && (
                <ul className="mt-6 grid gap-3">
                  {event.list.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="space-y-4 self-center rounded-lg border border-border bg-card p-6 leading-relaxed text-muted-foreground shadow-card sm:p-8">
              {event.closing.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </section>

      {otherEvents.length > 0 && (
        <section className="container-site pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            <Button asChild variant="outline">
              <Link to="/events">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All events
              </Link>
            </Button>
            {otherEvents.map((ev) => (
              <Link
                key={ev.slug}
                to={`/events/${ev.slug}`}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Next: {ev.title} →
              </Link>
            ))}
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
